[**Expressions**](../README.md)

***

[Expressions](../README.md) / Executor

# Interface: Executor

Defined in: [src/lib/expression/domain/expressions.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L5)

## Extended by

- [`Expressions`](Expressions.md)

## Methods

### eval()

> **eval**(`expression`, `data?`): `any`

Defined in: [src/lib/expression/domain/expressions.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L6)

#### Parameters

##### expression

`string`

##### data?

`any`

#### Returns

`any`

***

### evalAsync()

> **evalAsync**(`expression`, `data?`): `Promise`\<`any`\>

Defined in: [src/lib/expression/domain/expressions.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L7)

#### Parameters

##### expression

`string`

##### data?

`any`

#### Returns

`Promise`\<`any`\>

***

### execute()

> **execute**(`task`, `data?`): `Promise`\<`any`\>

Defined in: [src/lib/expression/domain/expressions.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L8)

#### Parameters

##### task

`string`

##### data?

`any`

#### Returns

`Promise`\<`any`\>
