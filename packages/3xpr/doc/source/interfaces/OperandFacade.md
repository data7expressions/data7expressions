[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandFacade

# Interface: OperandFacade

Defined in: [src/lib/operand/domain/services.ts:38](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L38)

## Extends

- [`OperandCloner`](OperandCloner.md)

## Extended by

- [`Expressions`](Expressions.md)

## Properties

### constBuilder

> **constBuilder**: [`ConstBuilder`](ConstBuilder.md)

Defined in: [src/lib/operand/domain/services.ts:39](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L39)

## Methods

### build()

> **build**(`expression`, `key?`): [`Operand`](../classes/Operand.md)

Defined in: [src/lib/operand/domain/services.ts:43](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L43)

#### Parameters

##### expression

`string`

##### key?

`string`

#### Returns

[`Operand`](../classes/Operand.md)

***

### clone()

> **clone**(`source`, `key?`): [`Operand`](../classes/Operand.md)

Defined in: [src/lib/operand/domain/services.ts:35](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L35)

#### Parameters

##### source

[`Operand`](../classes/Operand.md)

##### key?

`string`

#### Returns

[`Operand`](../classes/Operand.md)

#### Inherited from

[`OperandCloner`](OperandCloner.md).[`clone`](OperandCloner.md#clone)

***

### getBuilder()

> **getBuilder**(`key`): [`OperandBuilder`](OperandBuilder.md)

Defined in: [src/lib/operand/domain/services.ts:40](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L40)

#### Parameters

##### key

`string`

#### Returns

[`OperandBuilder`](OperandBuilder.md)

***

### parameters()

> **parameters**(`expression`): [`Parameter`](Parameter.md)[]

Defined in: [src/lib/operand/domain/services.ts:41](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L41)

#### Parameters

##### expression

`string`

#### Returns

[`Parameter`](Parameter.md)[]

***

### type()

> **type**(`expression`): `string`

Defined in: [src/lib/operand/domain/services.ts:42](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L42)

#### Parameters

##### expression

`string`

#### Returns

`string`
