[**Expressions**](../README.md)

***

[Expressions](../README.md) / Evaluator

# Class: `abstract` Evaluator

Defined in: [src/lib/operand/domain/entities.ts:26](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L26)

## Implements

- [`IEvaluator`](../interfaces/IEvaluator.md)

## Constructors

### Constructor

> **new Evaluator**(`operand`): `Evaluator`

Defined in: [src/lib/operand/domain/entities.ts:28](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L28)

#### Parameters

##### operand

[`Operand`](Operand.md)

#### Returns

`Evaluator`

## Methods

### eval()

> `abstract` **eval**(`context`): `any`

Defined in: [src/lib/operand/domain/entities.ts:29](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L29)

#### Parameters

##### context

[`Context`](Context.md)

#### Returns

`any`

#### Implementation of

[`IEvaluator`](../interfaces/IEvaluator.md).[`eval`](../interfaces/IEvaluator.md#eval)

***

### evalAsync()

> `abstract` **evalAsync**(`context`): `Promise`\<`any`\>

Defined in: [src/lib/operand/domain/entities.ts:30](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L30)

#### Parameters

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`IEvaluator`](../interfaces/IEvaluator.md).[`evalAsync`](../interfaces/IEvaluator.md#evalasync)

***

### isAsync()

> **isAsync**(): `boolean`

Defined in: [src/lib/operand/domain/entities.ts:39](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L39)

#### Returns

`boolean`
