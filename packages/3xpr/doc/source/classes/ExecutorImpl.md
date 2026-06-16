[**Expressions**](../README.md)

***

[Expressions](../README.md) / ExecutorImpl

# Class: ExecutorImpl

Defined in: [src/lib/expression/application/useCases/executor.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executor.ts#L5)

## Implements

- [`Executor`](../interfaces/Executor.md)

## Constructors

### Constructor

> **new ExecutorImpl**(`operand`): `ExecutorImpl`

Defined in: [src/lib/expression/application/useCases/executor.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executor.ts#L7)

#### Parameters

##### operand

[`OperandFacade`](../interfaces/OperandFacade.md)

#### Returns

`ExecutorImpl`

## Methods

### eval()

> **eval**(`expression`, `context`): `any`

Defined in: [src/lib/expression/application/useCases/executor.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executor.ts#L9)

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

Defined in: [src/lib/expression/application/useCases/executor.ts:14](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executor.ts#L14)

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

> **execute**(`expression`, `context`): `Promise`\<`any`\>

Defined in: [src/lib/expression/application/useCases/executor.ts:19](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/useCases/executor.ts#L19)

#### Parameters

##### expression

`string`

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`Executor`](../interfaces/Executor.md).[`execute`](../interfaces/Executor.md#execute)
