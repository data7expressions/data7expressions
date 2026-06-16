[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandBuilderCacheDecorator

# Class: OperandBuilderCacheDecorator

Defined in: [src/lib/operand/application/services/builderCacheDecorator.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builderCacheDecorator.ts#L7)

## Implements

- [`OperandBuilder`](../interfaces/OperandBuilder.md)

## Constructors

### Constructor

> **new OperandBuilderCacheDecorator**(`builder`, `cache`, `serializer`, `utils`): `OperandBuilderCacheDecorator`

Defined in: [src/lib/operand/application/services/builderCacheDecorator.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builderCacheDecorator.ts#L9)

#### Parameters

##### builder

[`OperandBuilder`](../interfaces/OperandBuilder.md)

##### cache

`ICache`\<`string`, `string`\>

##### serializer

[`OperandSerializer`](../interfaces/OperandSerializer.md)

##### utils

`IUtils`

#### Returns

`OperandBuilderCacheDecorator`

## Accessors

### evaluatorFactory

#### Get Signature

> **get** **evaluatorFactory**(): [`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

Defined in: [src/lib/operand/application/services/builderCacheDecorator.ts:16](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builderCacheDecorator.ts#L16)

##### Returns

[`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

#### Implementation of

[`OperandBuilder`](../interfaces/OperandBuilder.md).[`evaluatorFactory`](../interfaces/OperandBuilder.md#evaluatorfactory)

## Methods

### build()

> **build**(`expression`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/services/builderCacheDecorator.ts:20](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/builderCacheDecorator.ts#L20)

#### Parameters

##### expression

`string`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandBuilder`](../interfaces/OperandBuilder.md).[`build`](../interfaces/OperandBuilder.md#build)
