# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build    # tsc compile
npm run test     # jest (all tests)
npm run lint     # eslint src
npm run dist     # compile, lint, test, then package build output into dist/

# Single test file
npx jest --config ../../jest-unit-config.json --rootDir . src/dev/__tests__/array.test.ts
```

Tests live under `src/dev/__tests__/` (manual) and `src/dev/__tests__/auto/` (generated).

## Expression pipeline

Every call to `expressions.eval(expr, data)` runs through five sequential stages inside `OperandBuilderImpl.build()` (`operand/application/services/builder.ts`):

1. **Normalize** (`ExpressionNormalizer`) — strips whitespace/newlines except within strings and between alphanumeric tokens; returns `[char, line, col][]` tuples used for error positions.
2. **Parse** (`Parser`) — recursive-descent parser producing a raw `Operand` tree. Handles operators (with priority-based shunting), function calls, arrow functions, object/array literals, control flow (`if`, `for`, `forIn`, `while`, `switch`, `try/catch/throw`), template literals, and `$env` variables.
3. **Normalize operand tree** (`OperandNormalize`) — structural transforms on the raw AST.
4. **Complete** (`OperandComplete`) — assigns an `IEvaluator` to each `Operand` node by looking it up in the `EvaluatorFactory` registry.
5. **Reduce** (`OperandReduce`) — constant-folding: evaluates sub-trees where all children are `OperandType.Const` and replaces them with a single `Const` node.

**Caching**: `OperandBuilderCacheDecorator` (`operand/application/services/builderCacheDecorator.ts`) hashes the expression string, serializes the reduced `Operand` tree to a string, and caches it. On cache hit it deserializes and re-runs only the `Complete` step (evaluators are not serializable). This is why `OperandComplete` is duplicated in the decorator.

**Two builder modes**: `'expression'` (sync/async expression semantics) and `'task'` (async, broader execution semantics). Both share the same model but have separate `EvaluatorFactory` registries and caches. `executor.execute()` always uses the `'task'` builder.

## Key data structures

**`Operand`** (`shared/domain/operand.ts`) — the AST node:
- `type: OperandType` — one of ~30 variants (Const, Var, Env, Property, Operator, CallFunc, Arrow, ChildFunc, Block, If, While, For, ForIn, Switch, Try, Catch, Throw, etc.)
- `name` — operator symbol, function name, variable path, or constant value
- `children: Operand[]`
- `returnType?: Type` — set after the reduce step by `TypeService`
- `evaluator?: IEvaluator` — assigned during the Complete step; calling `operand.eval(context)` delegates to it

**`Context`** (`shared/domain/context.ts`) — execution state passed through every `eval` call:
- `data: Data` — hierarchical variable store; `getData(name)` walks the parent chain, so inner scopes (arrow function bodies, for loops) can read outer variables
- `token: Token` — per-execution identity with break/continue/signal state

**`ModelService`** (`model/domain/services.ts`) — the operator/function registry:
- Operators are registered with a signature string like `+(a:T,b:T):T` that encodes arity, param types, and return type
- `priority(name)` drives the shunting-yard logic in the parser
- `deterministic` flag on functions controls whether `OperandReduce` can fold them at build time
- `CoreLibrary` (`expression/infrastructure/library.ts`) loads all built-in operators and functions into the model at startup via `load(model)`

## Extension points

```ts
// Custom function
expressions.addFunction('myFn(a:number):number', (a: number) => a * 2, { deterministic: true, description: '...' })

// Custom operator
expressions.addOperator('??(a:T,b:T):T', (a: any, b: any) => a ?? b, { priority: 3, description: 'Nullish coalesce' })

// Custom library (groups related additions)
class MyLibrary implements Library {
  load(model: ModelService) { /* model.addFunction(...) */ }
}
expressions.addLibrary(new MyLibrary())

// Custom evaluator (use PrototypeEvaluator for cache-safe cloning)
class MyEvaluator extends PrototypeEvaluator {
  clone(operand: Operand) { return new MyEvaluator(operand) }
  eval(context: Context) { ... }
  async evalAsync(context: Context) { ... }
}
```

The `PrototypeEvaluator` pattern is required when the evaluator is registered in the factory and may be cloned from a cached operand tree. Plain `Evaluator` subclasses work only when registered via `EvaluatorBuilder`.

## Observer pattern

`ExecutorObserveDecorator` (`expression/application/useCases/executorObserveDecorator.ts`) wraps `ExecutorImpl` and calls registered `ActionObserver` instances before/after/on-error of each evaluation. Observers receive `{ expression, context, result?, error? }`. An observer can carry a `condition` expression that is itself evaluated against the context; the observer fires only if the condition is truthy.

## Converters

`expressions.convert(source, 'graphql')` translates a GraphQL selection set string into a `[expression, context]` tuple using `ExpressionConvertGraphql`. The `'function'` converter parses a function-definition source into an expression. New converters implement `ExpressionConverter` and are registered via `expressions.addConvert(key, converter)`.

## Wiring (object graph)

`ExpressionsBuilder.build()` (`expression/infrastructure/expressionsBuilder.ts`) is the single composition root:

```
ModelServiceImpl
  └── OperandFacadeBuilder.build()
        ├── ExpressionEvaluatorFactoryBuilder   (type='expression')
        ├── TaskEvaluatorFactoryBuilder          (type='task')
        ├── OperandBuilderCacheDecorator(x2)
        └── OperandFacadeImpl
  └── CoreLibrary.load(model)
  └── ExecutorObserveDecorator(ExecutorImpl)
  └── ExpressionsImpl  ← the Expressions singleton
```

The singleton `expressions` exported from `src/lib/index.ts` is built once at module load time. Shared helper utilities from `h3lp` (via `ExprH3lp`) and type primitives from `typ3s` (via `typeH3lp`) are injected at this point.
