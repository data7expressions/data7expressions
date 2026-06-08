[**Expressions**](../README.md)

***

[Expressions](../README.md) / EvaluatorFactory

# Interface: EvaluatorFactory

Defined in: [src/lib/operand/domain/services.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L6)

## Methods

### add()

> **add**(`key`, `evaluator`): `EvaluatorFactory`

Defined in: [src/lib/operand/domain/services.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L7)

#### Parameters

##### key

`string`

##### evaluator

[`EvaluatorBuilder`](EvaluatorBuilder.md)

#### Returns

`EvaluatorFactory`

***

### create()

> **create**(`operand`): `undefined` \| [`IEvaluator`](IEvaluator.md)

Defined in: [src/lib/operand/domain/services.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L9)

#### Parameters

##### operand

[`Operand`](../classes/Operand.md)

#### Returns

`undefined` \| [`IEvaluator`](IEvaluator.md)

***

### get()

> **get**(`key`): `undefined` \| [`EvaluatorBuilder`](EvaluatorBuilder.md)

Defined in: [src/lib/operand/domain/services.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L8)

#### Parameters

##### key

`string`

#### Returns

`undefined` \| [`EvaluatorBuilder`](EvaluatorBuilder.md)
