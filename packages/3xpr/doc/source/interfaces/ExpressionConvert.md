[**Expressions**](../README.md)

***

[Expressions](../README.md) / ExpressionConvert

# Interface: ExpressionConvert

Defined in: [src/lib/expression/domain/expressions.ts:19](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L19)

## Extended by

- [`Expressions`](Expressions.md)

## Methods

### addConvert()

> **addConvert**(`key`, `converter`): `ExpressionConvert`

Defined in: [src/lib/expression/domain/expressions.ts:20](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L20)

#### Parameters

##### key

`string`

##### converter

[`ExpressionConverter`](ExpressionConverter.md)

#### Returns

`ExpressionConvert`

***

### convert()

> **convert**(`source`, `from`): \[`string`, `any`\]

Defined in: [src/lib/expression/domain/expressions.ts:22](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L22)

#### Parameters

##### source

`any`

##### from

`string`

#### Returns

\[`string`, `any`\]

***

### getConvert()

> **getConvert**(`key`): [`ExpressionConverter`](ExpressionConverter.md)

Defined in: [src/lib/expression/domain/expressions.ts:21](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L21)

#### Parameters

##### key

`string`

#### Returns

[`ExpressionConverter`](ExpressionConverter.md)
