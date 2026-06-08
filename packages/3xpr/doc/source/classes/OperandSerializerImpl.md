[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandSerializerImpl

# Class: OperandSerializerImpl

Defined in: [src/lib/operand/application/services/serializer.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/serializer.ts#L5)

## Implements

- [`OperandSerializer`](../interfaces/OperandSerializer.md)

## Constructors

### Constructor

> **new OperandSerializerImpl**(): `OperandSerializerImpl`

#### Returns

`OperandSerializerImpl`

## Methods

### clone()

> **clone**(`sentence`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/services/serializer.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/serializer.ts#L6)

#### Parameters

##### sentence

[`Operand`](Operand.md)

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandSerializer`](../interfaces/OperandSerializer.md).[`clone`](../interfaces/OperandSerializer.md#clone)

***

### deserialize()

> **deserialize**(`value`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/application/services/serializer.ts:16](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/serializer.ts#L16)

#### Parameters

##### value

`string`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`OperandSerializer`](../interfaces/OperandSerializer.md).[`deserialize`](../interfaces/OperandSerializer.md#deserialize)

***

### serialize()

> **serialize**(`sentence`): `string`

Defined in: [src/lib/operand/application/services/serializer.ts:12](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/application/services/serializer.ts#L12)

#### Parameters

##### sentence

[`Operand`](Operand.md)

#### Returns

`string`

#### Implementation of

[`OperandSerializer`](../interfaces/OperandSerializer.md).[`serialize`](../interfaces/OperandSerializer.md#serialize)
