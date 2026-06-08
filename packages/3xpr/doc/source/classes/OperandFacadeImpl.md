[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandFacadeImpl

# Class: OperandFacadeImpl

Defined in: [src/lib/operand/application/facade.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L7)

## Implements

- [`OperandFacade`](../interfaces/OperandFacade.md)

## Constructors

### Constructor

> **new OperandFacadeImpl**(`constBuilder`, `parameterService`, `operandBuild`, `operandClone`): `OperandFacadeImpl`

Defined in: [src/lib/operand/application/facade.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L9)

#### Parameters

##### constBuilder

[`ConstBuilder`](../interfaces/ConstBuilder.md)

##### parameterService

[`ParameterService`](../interfaces/ParameterService.md)

##### operandBuild

[`OperandBuild`](OperandBuild.md)

##### operandClone

[`OperandClone`](OperandClone.md)

#### Returns

`OperandFacadeImpl`

## Properties

### constBuilder

> `readonly` **constBuilder**: [`ConstBuilder`](../interfaces/ConstBuilder.md)

Defined in: [src/lib/operand/application/facade.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L9)

#### Implementation of

[`OperandFacade`](../interfaces/OperandFacade.md).[`constBuilder`](../interfaces/OperandFacade.md#constbuilder)

## Methods

### build()

> **build**(`expression`, `key`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/facade.ts:38](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L38)

#### Parameters

##### expression

`string`

##### key

`string` = `'expression'`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandFacade`](../interfaces/OperandFacade.md).[`build`](../interfaces/OperandFacade.md#build)

***

### clone()

> **clone**(`source`, `key`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/facade.ts:42](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L42)

#### Parameters

##### source

[`Operand`](Operand.md)

##### key

`string` = `'expression'`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandFacade`](../interfaces/OperandFacade.md).[`clone`](../interfaces/OperandFacade.md#clone)

***

### getBuilder()

> **getBuilder**(`key`): [`OperandBuilder`](../interfaces/OperandBuilder.md)

Defined in: [src/lib/operand/application/facade.ts:14](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L14)

#### Parameters

##### key

`string`

#### Returns

[`OperandBuilder`](../interfaces/OperandBuilder.md)

#### Implementation of

[`OperandFacade`](../interfaces/OperandFacade.md).[`getBuilder`](../interfaces/OperandFacade.md#getbuilder)

***

### parameters()

> **parameters**(`expression`): [`Parameter`](../interfaces/Parameter.md)[]

Defined in: [src/lib/operand/application/facade.ts:23](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L23)

Get parameters of expression

#### Parameters

##### expression

`string`

expression

#### Returns

[`Parameter`](../interfaces/Parameter.md)[]

Parameters of expression

#### Implementation of

[`OperandFacade`](../interfaces/OperandFacade.md).[`parameters`](../interfaces/OperandFacade.md#parameters)

***

### type()

> **type**(`expression`): `string`

Defined in: [src/lib/operand/application/facade.ts:33](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/facade.ts#L33)

Get type of expression

#### Parameters

##### expression

`string`

expression

#### Returns

`string`

Type of expression

#### Implementation of

[`OperandFacade`](../interfaces/OperandFacade.md).[`type`](../interfaces/OperandFacade.md#type)
