[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandBuilderImpl

# Class: OperandBuilderImpl

Defined in: [src/lib/operand/application/services/builder.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builder.ts#L9)

## Implements

- [`OperandBuilder`](../interfaces/OperandBuilder.md)

## Constructors

### Constructor

> **new OperandBuilderImpl**(`evaluatorFactory`, `model`, `constBuilder`): `OperandBuilderImpl`

Defined in: [src/lib/operand/application/services/builder.ts:16](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builder.ts#L16)

#### Parameters

##### evaluatorFactory

[`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

##### model

[`ModelService`](../interfaces/ModelService.md)

##### constBuilder

[`ConstBuilder`](../interfaces/ConstBuilder.md)

#### Returns

`OperandBuilderImpl`

## Properties

### evaluatorFactory

> `readonly` **evaluatorFactory**: [`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

Defined in: [src/lib/operand/application/services/builder.ts:16](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builder.ts#L16)

#### Implementation of

[`OperandBuilder`](../interfaces/OperandBuilder.md).[`evaluatorFactory`](../interfaces/OperandBuilder.md#evaluatorfactory)

## Methods

### build()

> **build**(`expression`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/services/builder.ts:28](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builder.ts#L28)

#### Parameters

##### expression

`string`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandBuilder`](../interfaces/OperandBuilder.md).[`build`](../interfaces/OperandBuilder.md#build)
