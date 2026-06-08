[**Expressions**](../README.md)

***

[Expressions](../README.md) / OperandHelper

# Class: OperandHelper

Defined in: [src/lib/operand/infrastructure/helper.ts:4](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L4)

## Constructors

### Constructor

> **new OperandHelper**(`constBuilder`): `OperandHelper`

Defined in: [src/lib/operand/infrastructure/helper.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L6)

#### Parameters

##### constBuilder

[`ConstBuilder`](../interfaces/ConstBuilder.md)

#### Returns

`OperandHelper`

## Methods

### avg()

> **avg**(`list`, `variable`, `aggregate`, `context`): `number`

Defined in: [src/lib/operand/infrastructure/helper.ts:246](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L246)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`number`

***

### count()

> **count**(`list`, `variable`, `aggregate`, `context`): `number`

Defined in: [src/lib/operand/infrastructure/helper.ts:185](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L185)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`number`

***

### findAggregates()

> **findAggregates**(`operand`): [`Operand`](Operand.md)[]

Defined in: [src/lib/operand/infrastructure/helper.ts:134](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L134)

#### Parameters

##### operand

[`Operand`](Operand.md)

#### Returns

[`Operand`](Operand.md)[]

***

### first()

> **first**(`list`, `variable`, `aggregate`, `context`): `any`

Defined in: [src/lib/operand/infrastructure/helper.ts:197](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L197)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`any`

***

### getKeys()

> **getKeys**(`variable`, `fields`, `list`, `context`): `any`[]

Defined in: [src/lib/operand/infrastructure/helper.ts:92](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L92)

#### Parameters

##### variable

[`Operand`](Operand.md)

##### fields

[`Operand`](Operand.md)[]

##### list

`any`[]

##### context

[`Context`](Context.md)

#### Returns

`any`[]

***

### haveAggregates()

> **haveAggregates**(`operand`): `boolean`

Defined in: [src/lib/operand/infrastructure/helper.ts:121](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L121)

#### Parameters

##### operand

[`Operand`](Operand.md)

#### Returns

`boolean`

***

### last()

> **last**(`list`, `variable`, `aggregate`, `context`): `any`

Defined in: [src/lib/operand/infrastructure/helper.ts:208](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L208)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`any`

***

### max()

> **max**(`list`, `variable`, `aggregate`, `context`): `any`

Defined in: [src/lib/operand/infrastructure/helper.ts:220](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L220)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`any`

***

### min()

> **min**(`list`, `variable`, `aggregate`, `context`): `any`

Defined in: [src/lib/operand/infrastructure/helper.ts:233](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L233)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`any`

***

### objectKey()

> **objectKey**(`obj`): `any`

Defined in: [src/lib/operand/infrastructure/helper.ts:82](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L82)

#### Parameters

##### obj

`any`

#### Returns

`any`

***

### solveAggregates()

> **solveAggregates**(`list`, `variable`, `operand`, `context`): [`Operand`](Operand.md)

Defined in: [src/lib/operand/infrastructure/helper.ts:150](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L150)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### operand

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

[`Operand`](Operand.md)

***

### sum()

> **sum**(`list`, `variable`, `aggregate`, `context`): `number`

Defined in: [src/lib/operand/infrastructure/helper.ts:259](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L259)

#### Parameters

##### list

`any`[]

##### variable

[`Operand`](Operand.md)

##### aggregate

[`Operand`](Operand.md)

##### context

[`Context`](Context.md)

#### Returns

`number`

***

### toExpression()

> **toExpression**(`operand`): `string`

Defined in: [src/lib/operand/infrastructure/helper.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/infrastructure/helper.ts#L8)

#### Parameters

##### operand

[`Operand`](Operand.md)

#### Returns

`string`
