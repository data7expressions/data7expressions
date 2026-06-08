[**Expressions**](../README.md)

***

[Expressions](../README.md) / Operand

# Class: Operand

Defined in: [src/lib/shared/domain/operand.ts:43](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L43)

## Constructors

### Constructor

> **new Operand**(`pos`, `name`, `type`, `children`, `returnType?`): `Operand`

Defined in: [src/lib/shared/domain/operand.ts:48](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L48)

#### Parameters

##### pos

[`Position`](Position.md)

##### name

`any`

##### type

[`OperandType`](../enumerations/OperandType.md)

##### children

`Operand`[] = `[]`

##### returnType?

`Type`

#### Returns

`Operand`

## Properties

### children

> **children**: `Operand`[] = `[]`

Defined in: [src/lib/shared/domain/operand.ts:48](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L48)

***

### evaluator?

> `optional` **evaluator**: [`IEvaluator`](../interfaces/IEvaluator.md)

Defined in: [src/lib/shared/domain/operand.ts:44](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L44)

***

### id?

> `optional` **id**: `string`

Defined in: [src/lib/shared/domain/operand.ts:46](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L46)

***

### name

> **name**: `any`

Defined in: [src/lib/shared/domain/operand.ts:48](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L48)

***

### number?

> `optional` **number**: `number`

Defined in: [src/lib/shared/domain/operand.ts:45](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L45)

***

### pos

> `readonly` **pos**: [`Position`](Position.md)

Defined in: [src/lib/shared/domain/operand.ts:48](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L48)

***

### returnType?

> `optional` **returnType**: `Type`

Defined in: [src/lib/shared/domain/operand.ts:48](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L48)

***

### type

> `readonly` **type**: [`OperandType`](../enumerations/OperandType.md)

Defined in: [src/lib/shared/domain/operand.ts:48](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L48)

## Methods

### eval()

> **eval**(`context`): `any`

Defined in: [src/lib/shared/domain/operand.ts:49](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L49)

#### Parameters

##### context

[`Context`](Context.md)

#### Returns

`any`

***

### evalAsync()

> **evalAsync**(`context`): `Promise`\<`any`\>

Defined in: [src/lib/shared/domain/operand.ts:56](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L56)

#### Parameters

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>

***

### isAsync()

> **isAsync**(): `boolean`

Defined in: [src/lib/shared/domain/operand.ts:63](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L63)

#### Returns

`boolean`

***

### solve()

> **solve**(`context`): `Promise`\<`any`\>

Defined in: [src/lib/shared/domain/operand.ts:67](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/operand.ts#L67)

#### Parameters

##### context

[`Context`](Context.md)

#### Returns

`Promise`\<`any`\>
