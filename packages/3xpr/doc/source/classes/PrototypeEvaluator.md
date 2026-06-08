[**Expressions**](../README.md)

***

[Expressions](../README.md) / PrototypeEvaluator

# Class: `abstract` PrototypeEvaluator

Defined in: [src/lib/operand/domain/entities.ts:52](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L52)

## Implements

- [`IEvaluator`](../interfaces/IEvaluator.md)

## Constructors

### Constructor

> **new PrototypeEvaluator**(`operand?`): `PrototypeEvaluator`

Defined in: [src/lib/operand/domain/entities.ts:54](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L54)

#### Parameters

##### operand?

[`Operand`](Operand.md)

#### Returns

`PrototypeEvaluator`

## Methods

### clone()

> `abstract` **clone**(`operand`): [`IEvaluator`](../interfaces/IEvaluator.md)

Defined in: [src/lib/operand/domain/entities.ts:55](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L55)

#### Parameters

##### operand

[`Operand`](Operand.md)

#### Returns

[`IEvaluator`](../interfaces/IEvaluator.md)

***

### eval()

> `abstract` **eval**(`context`): `any`

Defined in: [src/lib/operand/domain/entities.ts:56](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L56)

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

Defined in: [src/lib/operand/domain/entities.ts:57](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/entities.ts#L57)

#### Parameters

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`IEvaluator`](../interfaces/IEvaluator.md).[`evalAsync`](../interfaces/IEvaluator.md#evalasync)
