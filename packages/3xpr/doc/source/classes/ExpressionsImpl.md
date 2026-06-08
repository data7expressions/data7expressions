[**Expressions**](../README.md)

***

[Expressions](../README.md) / ExpressionsImpl

# Class: ExpressionsImpl

Defined in: [src/lib/expression/application/expressions.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L6)

## Implements

- [`Expressions`](../interfaces/Expressions.md)

## Constructors

### Constructor

> **new ExpressionsImpl**(`model`, `expressionConvert`, `operandFacade`, `executor`, `listener`): `ExpressionsImpl`

Defined in: [src/lib/expression/application/expressions.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L8)

#### Parameters

##### model

[`ModelService`](../interfaces/ModelService.md)

##### expressionConvert

[`ExpressionConvert`](../interfaces/ExpressionConvert.md)

##### operandFacade

[`OperandFacade`](../interfaces/OperandFacade.md)

##### executor

[`Executor`](../interfaces/Executor.md)

##### listener

[`ExpressionListener`](../interfaces/ExpressionListener.md)

#### Returns

`ExpressionsImpl`

## Accessors

### constants

#### Get Signature

> **get** **constants**(): \[`string`, `any`\][]

Defined in: [src/lib/expression/application/expressions.ts:34](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L34)

##### Returns

\[`string`, `any`\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`constants`](../interfaces/Expressions.md#constants)

***

### constBuilder

#### Get Signature

> **get** **constBuilder**(): [`ConstBuilder`](../interfaces/ConstBuilder.md)

Defined in: [src/lib/expression/application/expressions.ts:118](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L118)

##### Returns

[`ConstBuilder`](../interfaces/ConstBuilder.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`constBuilder`](../interfaces/Expressions.md#constbuilder)

***

### enums

#### Get Signature

> **get** **enums**(): \[`string`, \[`string`, `any`\][]\][]

Defined in: [src/lib/expression/application/expressions.ts:26](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L26)

##### Returns

\[`string`, \[`string`, `any`\][]\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`enums`](../interfaces/Expressions.md#enums)

***

### formats

#### Get Signature

> **get** **formats**(): \[`string`, [`Format`](../interfaces/Format.md)\][]

Defined in: [src/lib/expression/application/expressions.ts:30](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L30)

##### Returns

\[`string`, [`Format`](../interfaces/Format.md)\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`formats`](../interfaces/Expressions.md#formats)

***

### functionAlias

#### Get Signature

> **get** **functionAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/expression/application/expressions.ts:18](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L18)

##### Returns

\[`string`, `any`\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`functionAlias`](../interfaces/Expressions.md#functionalias)

***

### functions

#### Get Signature

> **get** **functions**(): \[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

Defined in: [src/lib/expression/application/expressions.ts:38](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L38)

##### Returns

\[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`functions`](../interfaces/Expressions.md#functions)

***

### operatorAlias

#### Get Signature

> **get** **operatorAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/expression/application/expressions.ts:14](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L14)

##### Returns

\[`string`, `any`\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`operatorAlias`](../interfaces/Expressions.md#operatoralias)

***

### operators

#### Get Signature

> **get** **operators**(): \[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

Defined in: [src/lib/expression/application/expressions.ts:22](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L22)

##### Returns

\[`string`, [`OperatorMetadata`](../interfaces/OperatorMetadata.md)\][]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`operators`](../interfaces/Expressions.md#operators)

## Methods

### addConstant()

> **addConstant**(`key`, `value`): `void`

Defined in: [src/lib/expression/application/expressions.ts:58](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L58)

#### Parameters

##### key

`string`

##### value

`any`

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addConstant`](../interfaces/Expressions.md#addconstant)

***

### addConvert()

> **addConvert**(`key`, `converter`): [`ExpressionConvert`](../interfaces/ExpressionConvert.md)

Defined in: [src/lib/expression/application/expressions.ts:173](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L173)

#### Parameters

##### key

`string`

##### converter

[`ExpressionConverter`](../interfaces/ExpressionConverter.md)

#### Returns

[`ExpressionConvert`](../interfaces/ExpressionConvert.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addConvert`](../interfaces/Expressions.md#addconvert)

***

### addEnum()

> **addEnum**(`key`, `values`): `void`

Defined in: [src/lib/expression/application/expressions.ts:50](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L50)

#### Parameters

##### key

`string`

##### values

`any`

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addEnum`](../interfaces/Expressions.md#addenum)

***

### addFormat()

> **addFormat**(`key`, `pattern`): `void`

Defined in: [src/lib/expression/application/expressions.ts:54](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L54)

#### Parameters

##### key

`string`

##### pattern

`string`

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addFormat`](../interfaces/Expressions.md#addformat)

***

### addFunction()

> **addFunction**(`sing`, `source`, `additionalInfo`): `void`

Defined in: [src/lib/expression/application/expressions.ts:46](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L46)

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

[`Expressions`](../interfaces/Expressions.md).[`addFunction`](../interfaces/Expressions.md#addfunction)

***

### addFunctionAlias()

> **addFunctionAlias**(`alias`, `reference`): `void`

Defined in: [src/lib/expression/application/expressions.ts:66](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L66)

#### Parameters

##### alias

`string`

##### reference

`string`

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addFunctionAlias`](../interfaces/Expressions.md#addfunctionalias)

***

### addLibrary()

> **addLibrary**(`library`): `void`

Defined in: [src/lib/expression/application/expressions.ts:70](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L70)

#### Parameters

##### library

[`Library`](../interfaces/Library.md)

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addLibrary`](../interfaces/Expressions.md#addlibrary)

***

### addOperator()

> **addOperator**(`sing`, `source`, `additionalInfo`): `void`

Defined in: [src/lib/expression/application/expressions.ts:42](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L42)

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

[`Expressions`](../interfaces/Expressions.md).[`addOperator`](../interfaces/Expressions.md#addoperator)

***

### addOperatorAlias()

> **addOperatorAlias**(`alias`, `reference`): `void`

Defined in: [src/lib/expression/application/expressions.ts:62](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L62)

#### Parameters

##### alias

`string`

##### reference

`string`

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`addOperatorAlias`](../interfaces/Expressions.md#addoperatoralias)

***

### build()

> **build**(`expression`, `key?`): [`Operand`](Operand.md)

Defined in: [src/lib/expression/application/expressions.ts:144](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L144)

#### Parameters

##### expression

`string`

##### key?

`string`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`build`](../interfaces/Expressions.md#build)

***

### clone()

> **clone**(`source`, `key?`): [`Operand`](Operand.md)

Defined in: [src/lib/expression/application/expressions.ts:148](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L148)

#### Parameters

##### source

[`Operand`](Operand.md)

##### key?

`string`

#### Returns

[`Operand`](Operand.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`clone`](../interfaces/Expressions.md#clone)

***

### convert()

> **convert**(`source`, `from`): \[`string`, `any`\]

Defined in: [src/lib/expression/application/expressions.ts:182](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L182)

#### Parameters

##### source

`any`

##### from

`string`

#### Returns

\[`string`, `any`\]

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`convert`](../interfaces/Expressions.md#convert)

***

### eval()

> **eval**(`expression`, `data?`): `any`

Defined in: [src/lib/expression/application/expressions.ts:158](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L158)

Evaluate and solve expression

#### Parameters

##### expression

`string`

string expression

##### data?

`any`

Data with variables

#### Returns

`any`

Result of the evaluate expression

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`eval`](../interfaces/Expressions.md#eval)

***

### evalAsync()

> **evalAsync**(`expression`, `data`): `Promise`\<`any`\>

Defined in: [src/lib/expression/application/expressions.ts:163](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L163)

#### Parameters

##### expression

`string`

##### data

`any` = `{}`

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`evalAsync`](../interfaces/Expressions.md#evalasync)

***

### execute()

> **execute**(`task`, `data`): `Promise`\<`any`\>

Defined in: [src/lib/expression/application/expressions.ts:168](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L168)

#### Parameters

##### task

`string`

##### data

`any` = `{}`

#### Returns

`Promise`\<`any`\>

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`execute`](../interfaces/Expressions.md#execute)

***

### getBuilder()

> **getBuilder**(`key`): [`OperandBuilder`](../interfaces/OperandBuilder.md)

Defined in: [src/lib/expression/application/expressions.ts:122](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L122)

#### Parameters

##### key

`string`

#### Returns

[`OperandBuilder`](../interfaces/OperandBuilder.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getBuilder`](../interfaces/Expressions.md#getbuilder)

***

### getConstantValue()

> **getConstantValue**(`name`): `any`

Defined in: [src/lib/expression/application/expressions.ts:74](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L74)

#### Parameters

##### name

`string`

#### Returns

`any`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getConstantValue`](../interfaces/Expressions.md#getconstantvalue)

***

### getConvert()

> **getConvert**(`key`): [`ExpressionConverter`](../interfaces/ExpressionConverter.md)

Defined in: [src/lib/expression/application/expressions.ts:178](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L178)

#### Parameters

##### key

`string`

#### Returns

[`ExpressionConverter`](../interfaces/ExpressionConverter.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getConvert`](../interfaces/Expressions.md#getconvert)

***

### getEnum()

> **getEnum**(`name`): `any`

Defined in: [src/lib/expression/application/expressions.ts:82](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L82)

#### Parameters

##### name

`string`

#### Returns

`any`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getEnum`](../interfaces/Expressions.md#getenum)

***

### getEnumValue()

> **getEnumValue**(`name`, `option`): `any`

Defined in: [src/lib/expression/application/expressions.ts:78](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L78)

#### Parameters

##### name

`string`

##### option

`string`

#### Returns

`any`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getEnumValue`](../interfaces/Expressions.md#getenumvalue)

***

### getFormat()

> **getFormat**(`name`): `undefined` \| [`Format`](../interfaces/Format.md)

Defined in: [src/lib/expression/application/expressions.ts:86](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L86)

#### Parameters

##### name

`string`

#### Returns

`undefined` \| [`Format`](../interfaces/Format.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getFormat`](../interfaces/Expressions.md#getformat)

***

### getFunction()

> **getFunction**(`name`): [`OperatorMetadata`](../interfaces/OperatorMetadata.md)

Defined in: [src/lib/expression/application/expressions.ts:94](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L94)

#### Parameters

##### name

`string`

#### Returns

[`OperatorMetadata`](../interfaces/OperatorMetadata.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getFunction`](../interfaces/Expressions.md#getfunction)

***

### getOperator()

> **getOperator**(`operator`, `operands?`): [`OperatorMetadata`](../interfaces/OperatorMetadata.md)

Defined in: [src/lib/expression/application/expressions.ts:90](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L90)

#### Parameters

##### operator

`string`

##### operands?

`number`

#### Returns

[`OperatorMetadata`](../interfaces/OperatorMetadata.md)

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`getOperator`](../interfaces/Expressions.md#getoperator)

***

### isConstant()

> **isConstant**(`name`): `boolean`

Defined in: [src/lib/expression/application/expressions.ts:106](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L106)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`isConstant`](../interfaces/Expressions.md#isconstant)

***

### isEnum()

> **isEnum**(`name`): `boolean`

Defined in: [src/lib/expression/application/expressions.ts:102](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L102)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`isEnum`](../interfaces/Expressions.md#isenum)

***

### isFunction()

> **isFunction**(`name`): `boolean`

Defined in: [src/lib/expression/application/expressions.ts:114](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L114)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`isFunction`](../interfaces/Expressions.md#isfunction)

***

### isOperator()

> **isOperator**(`name`, `operands?`): `boolean`

Defined in: [src/lib/expression/application/expressions.ts:110](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L110)

#### Parameters

##### name

`string`

##### operands?

`number`

#### Returns

`boolean`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`isOperator`](../interfaces/Expressions.md#isoperator)

***

### parameters()

> **parameters**(`expression`): [`Parameter`](../interfaces/Parameter.md)[]

Defined in: [src/lib/expression/application/expressions.ts:131](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L131)

Get parameters of expression

#### Parameters

##### expression

`string`

expression

#### Returns

[`Parameter`](../interfaces/Parameter.md)[]

Parameters of expression

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`parameters`](../interfaces/Expressions.md#parameters)

***

### priority()

> **priority**(`name`, `cardinality?`): `number`

Defined in: [src/lib/expression/application/expressions.ts:98](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L98)

#### Parameters

##### name

`string`

##### cardinality?

`number`

#### Returns

`number`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`priority`](../interfaces/Expressions.md#priority)

***

### subscribe()

> **subscribe**(`observer`): `void`

Defined in: [src/lib/expression/application/expressions.ts:187](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L187)

#### Parameters

##### observer

[`ActionObserver`](ActionObserver.md)

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`subscribe`](../interfaces/Expressions.md#subscribe)

***

### type()

> **type**(`expression`): `string`

Defined in: [src/lib/expression/application/expressions.ts:140](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L140)

Get type of expression

#### Parameters

##### expression

`string`

expression

#### Returns

`string`

Type of expression

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`type`](../interfaces/Expressions.md#type)

***

### unsubscribe()

> **unsubscribe**(`observer`): `void`

Defined in: [src/lib/expression/application/expressions.ts:191](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/application/expressions.ts#L191)

#### Parameters

##### observer

[`ActionObserver`](ActionObserver.md)

#### Returns

`void`

#### Implementation of

[`Expressions`](../interfaces/Expressions.md).[`unsubscribe`](../interfaces/Expressions.md#unsubscribe)
