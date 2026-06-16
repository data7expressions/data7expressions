[**Expressions**](../README.md)

***

[Expressions](../README.md) / ModelService

# Interface: ModelService

Defined in: [src/lib/model/domain/services.ts:4](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L4)

## Extended by

- [`Expressions`](Expressions.md)

## Accessors

### constants

#### Get Signature

> **get** **constants**(): \[`string`, `any`\][]

Defined in: [src/lib/model/domain/services.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L9)

##### Returns

\[`string`, `any`\][]

***

### enums

#### Get Signature

> **get** **enums**(): \[`string`, \[`string`, `any`\][]\][]

Defined in: [src/lib/model/domain/services.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L7)

##### Returns

\[`string`, \[`string`, `any`\][]\][]

***

### formats

#### Get Signature

> **get** **formats**(): \[`string`, [`Format`](Format.md)\][]

Defined in: [src/lib/model/domain/services.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L8)

##### Returns

\[`string`, [`Format`](Format.md)\][]

***

### functionAlias

#### Get Signature

> **get** **functionAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/model/domain/services.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L6)

##### Returns

\[`string`, `any`\][]

***

### functions

#### Get Signature

> **get** **functions**(): \[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

Defined in: [src/lib/model/domain/services.ts:11](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L11)

##### Returns

\[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

***

### operatorAlias

#### Get Signature

> **get** **operatorAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/model/domain/services.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L5)

##### Returns

\[`string`, `any`\][]

***

### operators

#### Get Signature

> **get** **operators**(): \[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

Defined in: [src/lib/model/domain/services.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L10)

##### Returns

\[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

## Methods

### addConstant()

> **addConstant**(`key`, `value`): `void`

Defined in: [src/lib/model/domain/services.ts:14](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L14)

#### Parameters

##### key

`string`

##### value

`any`

#### Returns

`void`

***

### addEnum()

> **addEnum**(`name`, `values`): `void`

Defined in: [src/lib/model/domain/services.ts:13](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L13)

#### Parameters

##### name

`string`

##### values

`any`

#### Returns

`void`

***

### addFormat()

> **addFormat**(`key`, `pattern`): `void`

Defined in: [src/lib/model/domain/services.ts:15](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L15)

#### Parameters

##### key

`string`

##### pattern

`string`

#### Returns

`void`

***

### addFunction()

> **addFunction**(`sing`, `source`, `additionalInfo`): `void`

Defined in: [src/lib/model/domain/services.ts:17](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L17)

#### Parameters

##### sing

`string`

##### source

`any`

##### additionalInfo

[`FunctionAdditionalInfo`](FunctionAdditionalInfo.md)

#### Returns

`void`

***

### addFunctionAlias()

> **addFunctionAlias**(`alias`, `reference`): `void`

Defined in: [src/lib/model/domain/services.ts:19](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L19)

#### Parameters

##### alias

`string`

##### reference

`string`

#### Returns

`void`

***

### addLibrary()

> **addLibrary**(`library`): `void`

Defined in: [src/lib/model/domain/services.ts:21](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L21)

#### Parameters

##### library

[`Library`](Library.md)

#### Returns

`void`

***

### addOperator()

> **addOperator**(`sing`, `source`, `additionalInfo`): `void`

Defined in: [src/lib/model/domain/services.ts:16](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L16)

#### Parameters

##### sing

`string`

##### source

`any`

##### additionalInfo

[`OperatorAdditionalInfo`](OperatorAdditionalInfo.md)

#### Returns

`void`

***

### addOperatorAlias()

> **addOperatorAlias**(`alias`, `reference`): `void`

Defined in: [src/lib/model/domain/services.ts:18](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L18)

#### Parameters

##### alias

`string`

##### reference

`string`

#### Returns

`void`

***

### getConstantValue()

> **getConstantValue**(`name`): `any`

Defined in: [src/lib/model/domain/services.ts:22](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L22)

#### Parameters

##### name

`string`

#### Returns

`any`

***

### getEnum()

> **getEnum**(`name`): `any`

Defined in: [src/lib/model/domain/services.ts:24](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L24)

#### Parameters

##### name

`string`

#### Returns

`any`

***

### getEnumValue()

> **getEnumValue**(`name`, `option`): `any`

Defined in: [src/lib/model/domain/services.ts:23](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L23)

#### Parameters

##### name

`string`

##### option

`string`

#### Returns

`any`

***

### getFormat()

> **getFormat**(`name`): `undefined` \| [`Format`](Format.md)

Defined in: [src/lib/model/domain/services.ts:25](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L25)

#### Parameters

##### name

`string`

#### Returns

`undefined` \| [`Format`](Format.md)

***

### getFunction()

> **getFunction**(`name`): [`OperatorMetadata`](OperatorMetadata.md)

Defined in: [src/lib/model/domain/services.ts:27](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L27)

#### Parameters

##### name

`string`

#### Returns

[`OperatorMetadata`](OperatorMetadata.md)

***

### getOperator()

> **getOperator**(`operator`, `operands?`): [`OperatorMetadata`](OperatorMetadata.md)

Defined in: [src/lib/model/domain/services.ts:26](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L26)

#### Parameters

##### operator

`string`

##### operands?

`number`

#### Returns

[`OperatorMetadata`](OperatorMetadata.md)

***

### isConstant()

> **isConstant**(`name`): `boolean`

Defined in: [src/lib/model/domain/services.ts:30](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L30)

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### isEnum()

> **isEnum**(`name`): `boolean`

Defined in: [src/lib/model/domain/services.ts:29](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L29)

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### isFunction()

> **isFunction**(`name`): `boolean`

Defined in: [src/lib/model/domain/services.ts:32](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L32)

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### isOperator()

> **isOperator**(`name`, `operands?`): `boolean`

Defined in: [src/lib/model/domain/services.ts:31](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L31)

#### Parameters

##### name

`string`

##### operands?

`number`

#### Returns

`boolean`

***

### priority()

> **priority**(`name`, `cardinality?`): `number`

Defined in: [src/lib/model/domain/services.ts:28](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L28)

#### Parameters

##### name

`string`

##### cardinality?

`number`

#### Returns

`number`
