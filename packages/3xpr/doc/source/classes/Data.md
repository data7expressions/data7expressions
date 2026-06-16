[**Expressions**](../README.md)

***

[Expressions](../README.md) / Data

# Class: Data

Defined in: [src/lib/shared/domain/context.ts:4](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L4)

## Constructors

### Constructor

> **new Data**(`data`, `parent?`): `Data`

Defined in: [src/lib/shared/domain/context.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L6)

#### Parameters

##### data

`any` = `{}`

##### parent?

`Data`

#### Returns

`Data`

## Properties

### data

> **data**: `any` = `{}`

Defined in: [src/lib/shared/domain/context.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L6)

***

### parent?

> `optional` **parent**: `Data`

Defined in: [src/lib/shared/domain/context.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L6)

## Methods

### contains()

> **contains**(`name`): `boolean`

Defined in: [src/lib/shared/domain/context.ts:18](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L18)

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### get()

> **get**(`name`): `any`

Defined in: [src/lib/shared/domain/context.ts:28](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L28)

#### Parameters

##### name

`string`

#### Returns

`any`

***

### getData()

> **getData**(`variable`): `any`

Defined in: [src/lib/shared/domain/context.ts:12](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L12)

#### Parameters

##### variable

`string`

#### Returns

`any`

***

### init()

> **init**(`name`, `value`): `void`

Defined in: [src/lib/shared/domain/context.ts:40](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L40)

#### Parameters

##### name

`string`

##### value

`any`

#### Returns

`void`

***

### newData()

> **newData**(): `Data`

Defined in: [src/lib/shared/domain/context.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L8)

#### Returns

`Data`

***

### set()

> **set**(`name`, `value`): `boolean`

Defined in: [src/lib/shared/domain/context.ts:34](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/context.ts#L34)

#### Parameters

##### name

`string`

##### value

`any`

#### Returns

`boolean`
