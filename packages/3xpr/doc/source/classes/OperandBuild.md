[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandBuild

# Class: OperandBuild

Defined in: [src/lib/operand/application/useCases/build.ts:4](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/build.ts#L4)

## Constructors

### Constructor

> **new OperandBuild**(): `OperandBuild`

Defined in: [src/lib/operand/application/useCases/build.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/build.ts#L6)

#### Returns

`OperandBuild`

## Methods

### add()

> **add**(`key`, `builder`): `OperandBuild`

Defined in: [src/lib/operand/application/useCases/build.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/build.ts#L10)

#### Parameters

##### key

`string`

##### builder

[`OperandBuilder`](../interfaces/OperandBuilder.md)

#### Returns

`OperandBuild`

***

### build()

> **build**(`expression`, `key`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/useCases/build.ts:19](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/build.ts#L19)

#### Parameters

##### expression

`string`

##### key

`string` = `'expression'`

#### Returns

[`Operand`](Operand.md)

***

### get()

> **get**(`key`): [`OperandBuilder`](../interfaces/OperandBuilder.md)

Defined in: [src/lib/operand/application/useCases/build.ts:15](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/build.ts#L15)

#### Parameters

##### key

`string`

#### Returns

[`OperandBuilder`](../interfaces/OperandBuilder.md)
