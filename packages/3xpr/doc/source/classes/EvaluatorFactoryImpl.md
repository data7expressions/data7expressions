[**Expressions**](../README.md)

***

[Expressions](../README.md) / EvaluatorFactoryImpl

# Class: EvaluatorFactoryImpl

Defined in: [src/lib/operand/application/services/factory.ts:4](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/factory.ts#L4)

## Implements

- [`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

## Constructors

### Constructor

> **new EvaluatorFactoryImpl**(): `EvaluatorFactoryImpl`

Defined in: [src/lib/operand/application/services/factory.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/factory.ts#L6)

#### Returns

`EvaluatorFactoryImpl`

## Methods

### add()

> **add**(`key`, `evaluator`): [`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

Defined in: [src/lib/operand/application/services/factory.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/factory.ts#L10)

#### Parameters

##### key

`string`

##### evaluator

[`EvaluatorBuilder`](../interfaces/EvaluatorBuilder.md)

#### Returns

[`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)

#### Implementation of

[`EvaluatorFactory`](../interfaces/EvaluatorFactory.md).[`add`](../interfaces/EvaluatorFactory.md#add)

***

### create()

> **create**(`operand`): `undefined` \| [`IEvaluator`](../interfaces/IEvaluator.md)

Defined in: [src/lib/operand/application/services/factory.ts:19](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/factory.ts#L19)

#### Parameters

##### operand

[`Operand`](Operand.md)

#### Returns

`undefined` \| [`IEvaluator`](../interfaces/IEvaluator.md)

#### Implementation of

[`EvaluatorFactory`](../interfaces/EvaluatorFactory.md).[`create`](../interfaces/EvaluatorFactory.md#create)

***

### get()

> **get**(`key`): `undefined` \| [`EvaluatorBuilder`](../interfaces/EvaluatorBuilder.md)

Defined in: [src/lib/operand/application/services/factory.ts:15](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/factory.ts#L15)

#### Parameters

##### key

`string`

#### Returns

`undefined` \| [`EvaluatorBuilder`](../interfaces/EvaluatorBuilder.md)

#### Implementation of

[`EvaluatorFactory`](../interfaces/EvaluatorFactory.md).[`get`](../interfaces/EvaluatorFactory.md#get)
