[**Expressions**](../README.md)

***

[Expressions](../README.md) / ModelServiceImpl

# Class: ModelServiceImpl

Defined in: [src/lib/model/application/modelService.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L5)

## Implements

- [`ModelService`](../interfaces/ModelService.md)

## Constructors

### Constructor

> **new ModelServiceImpl**(): `ModelServiceImpl`

Defined in: [src/lib/model/application/modelService.ts:13](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L13)

#### Returns

`ModelServiceImpl`

## Properties

### \_functionAlias

> **\_functionAlias**: `any`

Defined in: [src/lib/model/application/modelService.ts:12](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L12)

***

### \_operatorAlias

> **\_operatorAlias**: `any`

Defined in: [src/lib/model/application/modelService.ts:11](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L11)

## Accessors

### constants

#### Get Signature

> **get** **constants**(): \[`string`, `any`\][]

Defined in: [src/lib/model/application/modelService.ts:31](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L31)

##### Returns

\[`string`, `any`\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`constants`](../interfaces/ModelService.md#constants)

***

### enums

#### Get Signature

> **get** **enums**(): \[`string`, \[`string`, `any`\][]\][]

Defined in: [src/lib/model/application/modelService.ts:39](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L39)

##### Returns

\[`string`, \[`string`, `any`\][]\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`enums`](../interfaces/ModelService.md#enums)

***

### formats

#### Get Signature

> **get** **formats**(): \[`string`, [`Format`](../interfaces/Format.md)\][]

Defined in: [src/lib/model/application/modelService.ts:35](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L35)

##### Returns

\[`string`, [`Format`](../interfaces/Format.md)\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`formats`](../interfaces/ModelService.md#formats)

***

### functionAlias

#### Get Signature

> **get** **functionAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/model/application/modelService.ts:27](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L27)

##### Returns

\[`string`, `any`\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`functionAlias`](../interfaces/ModelService.md#functionalias)

***

### functions

#### Get Signature

> **get** **functions**(): \[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

Defined in: [src/lib/model/application/modelService.ts:59](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L59)

##### Returns

\[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`functions`](../interfaces/ModelService.md#functions)

***

### operatorAlias

#### Get Signature

> **get** **operatorAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/model/application/modelService.ts:23](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L23)

##### Returns

\[`string`, `any`\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`operatorAlias`](../interfaces/ModelService.md#operatoralias)

***

### operators

#### Get Signature

> **get** **operators**(): \[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

Defined in: [src/lib/model/application/modelService.ts:43](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L43)

##### Returns

\[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`operators`](../interfaces/ModelService.md#operators)

## Methods

### addConstant()

> **addConstant**(`key`, `value`): `void`

Defined in: [src/lib/model/application/modelService.ts:89](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L89)

#### Parameters

##### key

`string`

##### value

`any`

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addConstant`](../interfaces/ModelService.md#addconstant)

***

### addEnum()

> **addEnum**(`name`, `values`): `void`

Defined in: [src/lib/model/application/modelService.ts:69](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L69)

#### Parameters

##### name

`string`

##### values

`any`

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addEnum`](../interfaces/ModelService.md#addenum)

***

### addFormat()

> **addFormat**(`key`, `pattern`): `void`

Defined in: [src/lib/model/application/modelService.ts:85](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L85)

#### Parameters

##### key

`string`

##### pattern

`string`

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addFormat`](../interfaces/ModelService.md#addformat)

***

### addFunction()

> **addFunction**(`sing`, `source`, `additionalInfo`): `void`

Defined in: [src/lib/model/application/modelService.ts:132](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L132)

#### Parameters

##### sing

`string`

##### source

`any`

##### additionalInfo

[`FunctionAdditionalInfo`](../interfaces/FunctionAdditionalInfo.md)

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addFunction`](../interfaces/ModelService.md#addfunction)

***

### addFunctionAlias()

> **addFunctionAlias**(`alias`, `reference`): `void`

Defined in: [src/lib/model/application/modelService.ts:97](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L97)

#### Parameters

##### alias

`string`

##### reference

`string`

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addFunctionAlias`](../interfaces/ModelService.md#addfunctionalias)

***

### addLibrary()

> **addLibrary**(`library`): `void`

Defined in: [src/lib/model/application/modelService.ts:101](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L101)

#### Parameters

##### library

[`Library`](../interfaces/Library.md)

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addLibrary`](../interfaces/ModelService.md#addlibrary)

***

### addOperator()

> **addOperator**(`sing`, `source`, `additionalInfo`): `void`

Defined in: [src/lib/model/application/modelService.ts:105](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L105)

#### Parameters

##### sing

`string`

##### source

`any`

##### additionalInfo

[`OperatorAdditionalInfo`](../interfaces/OperatorAdditionalInfo.md)

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addOperator`](../interfaces/ModelService.md#addoperator)

***

### addOperatorAlias()

> **addOperatorAlias**(`alias`, `reference`): `void`

Defined in: [src/lib/model/application/modelService.ts:93](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L93)

#### Parameters

##### alias

`string`

##### reference

`string`

#### Returns

`void`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`addOperatorAlias`](../interfaces/ModelService.md#addoperatoralias)

***

### getConstantValue()

> **getConstantValue**(`name`): `any`

Defined in: [src/lib/model/application/modelService.ts:171](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L171)

#### Parameters

##### name

`string`

#### Returns

`any`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`getConstantValue`](../interfaces/ModelService.md#getconstantvalue)

***

### getEnum()

> **getEnum**(`name`): \[`string`, `any`\][]

Defined in: [src/lib/model/application/modelService.ts:167](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L167)

#### Parameters

##### name

`string`

#### Returns

\[`string`, `any`\][]

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`getEnum`](../interfaces/ModelService.md#getenum)

***

### getEnumValue()

> **getEnumValue**(`name`, `option`): `any`

Defined in: [src/lib/model/application/modelService.ts:155](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L155)

#### Parameters

##### name

`string`

##### option

`string`

#### Returns

`any`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`getEnumValue`](../interfaces/ModelService.md#getenumvalue)

***

### getFormat()

> **getFormat**(`name`): `undefined` \| [`Format`](../interfaces/Format.md)

Defined in: [src/lib/model/application/modelService.ts:175](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L175)

#### Parameters

##### name

`string`

#### Returns

`undefined` \| [`Format`](../interfaces/Format.md)

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`getFormat`](../interfaces/ModelService.md#getformat)

***

### getFunction()

> **getFunction**(`name`): [`OperatorMetadata`](../interfaces/OperatorMetadata.md)

Defined in: [src/lib/model/application/modelService.ts:203](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L203)

#### Parameters

##### name

`string`

#### Returns

[`OperatorMetadata`](../interfaces/OperatorMetadata.md)

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`getFunction`](../interfaces/ModelService.md#getfunction)

***

### getOperator()

> **getOperator**(`name`, `operands?`): [`OperatorMetadata`](../interfaces/OperatorMetadata.md)

Defined in: [src/lib/model/application/modelService.ts:179](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L179)

#### Parameters

##### name

`string`

##### operands?

`number`

#### Returns

[`OperatorMetadata`](../interfaces/OperatorMetadata.md)

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`getOperator`](../interfaces/ModelService.md#getoperator)

***

### isConstant()

> **isConstant**(`name`): `boolean`

Defined in: [src/lib/model/application/modelService.ts:221](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L221)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`isConstant`](../interfaces/ModelService.md#isconstant)

***

### isEnum()

> **isEnum**(`name`): `boolean`

Defined in: [src/lib/model/application/modelService.ts:216](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L216)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`isEnum`](../interfaces/ModelService.md#isenum)

***

### isFunction()

> **isFunction**(`name`): `boolean`

Defined in: [src/lib/model/application/modelService.ts:241](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L241)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`isFunction`](../interfaces/ModelService.md#isfunction)

***

### isOperator()

> **isOperator**(`name`, `operands?`): `boolean`

Defined in: [src/lib/model/application/modelService.ts:225](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L225)

#### Parameters

##### name

`string`

##### operands?

`number`

#### Returns

`boolean`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`isOperator`](../interfaces/ModelService.md#isoperator)

***

### priority()

> **priority**(`name`, `cardinality?`): `number`

Defined in: [src/lib/model/application/modelService.ts:245](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/application/modelService.ts#L245)

#### Parameters

##### name

`string`

##### cardinality?

`number`

#### Returns

`number`

#### Implementation of

[`ModelService`](../interfaces/ModelService.md).[`priority`](../interfaces/ModelService.md#priority)
