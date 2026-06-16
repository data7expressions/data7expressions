[**Expressions**](../README.md)

***

[Expressions](../README.md) / ExecutorObserveDecorator

# Class: ExecutorObserveDecorator

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:4](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L4)

## Implements

- [`Executor`](../interfaces/Executor.md)
- [`ExpressionListener`](../interfaces/ExpressionListener.md)

## Constructors

### Constructor

> **new ExecutorObserveDecorator**(`executor`): `ExecutorObserveDecorator`

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L8)

#### Parameters

##### executor

[`Executor`](../interfaces/Executor.md)

#### Returns

`ExecutorObserveDecorator`

## Methods

### eval()

> **eval**(`expression`, `context`): `any`

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L10)

#### Parameters

##### expression

`string`

##### context

[`Context`](Context.md)

#### Returns

`any`

#### Implementation of

[`Executor`](../interfaces/Executor.md).[`eval`](../interfaces/Executor.md#eval)

***

### evalAsync()

> **evalAsync**(`expression`, `context`): `Promise`\<`any`\>

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:22](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L22)

#### Parameters

##### expression

`string`

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`Executor`](../interfaces/Executor.md).[`evalAsync`](../interfaces/Executor.md#evalasync)

***

### execute()

> **execute**(`task`, `context`): `Promise`\<`any`\>

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:34](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L34)

#### Parameters

##### task

`string`

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`Executor`](../interfaces/Executor.md).[`execute`](../interfaces/Executor.md#execute)

***

### subscribe()

> **subscribe**(`observer`): `void`

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:47](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L47)

#### Parameters

##### observer

[`ActionObserver`](ActionObserver.md)

#### Returns

`void`

#### Implementation of

[`ExpressionListener`](../interfaces/ExpressionListener.md).[`subscribe`](../interfaces/ExpressionListener.md#subscribe)

***

### unsubscribe()

> **unsubscribe**(`observer`): `void`

Defined in: [src/lib/expression/application/useCases/executorObserveDecorator.ts:51](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executorObserveDecorator.ts#L51)

#### Parameters

##### observer

[`ActionObserver`](ActionObserver.md)

#### Returns

`void`

#### Implementation of

[`ExpressionListener`](../interfaces/ExpressionListener.md).[`unsubscribe`](../interfaces/ExpressionListener.md#unsubscribe)
