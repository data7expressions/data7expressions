[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandClone

# Class: OperandClone

Defined in: [src/lib/operand/application/useCases/clone.ts:3](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/clone.ts#L3)

## Implements

- [`OperandCloner`](../interfaces/OperandCloner.md)

## Constructors

### Constructor

> **new OperandClone**(`factories`): `OperandClone`

Defined in: [src/lib/operand/application/useCases/clone.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/clone.ts#L5)

#### Parameters

##### factories

\[`string`, [`EvaluatorFactory`](../interfaces/EvaluatorFactory.md)\][]

#### Returns

`OperandClone`

## Methods

### clone()

> **clone**(`operand`, `type`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/useCases/clone.ts:15](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/useCases/clone.ts#L15)

#### Parameters

##### operand

[`Operand`](Operand.md)

##### type

`string`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandCloner`](../interfaces/OperandCloner.md).[`clone`](../interfaces/OperandCloner.md#clone)
