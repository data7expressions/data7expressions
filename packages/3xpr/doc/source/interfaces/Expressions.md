[**Expressions**](../README.md)

***

[Expressions](../README.md) / Expressions

# Interface: Expressions

Defined in: [src/lib/expression/domain/expressions.ts:24](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L24)

## Extends

- [`ModelService`](ModelService.md).[`Executor`](Executor.md).[`OperandFacade`](OperandFacade.md).[`ExpressionConvert`](ExpressionConvert.md).[`ExpressionListener`](ExpressionListener.md)

## Properties

### constBuilder

> **constBuilder**: [`ConstBuilder`](ConstBuilder.md)

Defined in: [src/lib/operand/domain/services.ts:39](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L39)

#### Inherited from

[`OperandFacade`](OperandFacade.md).[`constBuilder`](OperandFacade.md#constbuilder)

## Accessors

### constants

#### Get Signature

> **get** **constants**(): \[`string`, `any`\][]

Defined in: [src/lib/model/domain/services.ts:9](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L9)

##### Returns

\[`string`, `any`\][]

#### Inherited from

[`ModelService`](ModelService.md).[`constants`](ModelService.md#constants)

***

### enums

#### Get Signature

> **get** **enums**(): \[`string`, \[`string`, `any`\][]\][]

Defined in: [src/lib/model/domain/services.ts:7](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L7)

##### Returns

\[`string`, \[`string`, `any`\][]\][]

#### Inherited from

[`ModelService`](ModelService.md).[`enums`](ModelService.md#enums)

***

### formats

#### Get Signature

> **get** **formats**(): \[`string`, [`Format`](Format.md)\][]

Defined in: [src/lib/model/domain/services.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L8)

##### Returns

\[`string`, [`Format`](Format.md)\][]

#### Inherited from

[`ModelService`](ModelService.md).[`formats`](ModelService.md#formats)

***

### functionAlias

#### Get Signature

> **get** **functionAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/model/domain/services.ts:6](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L6)

##### Returns

\[`string`, `any`\][]

#### Inherited from

[`ModelService`](ModelService.md).[`functionAlias`](ModelService.md#functionalias)

***

### functions

#### Get Signature

> **get** **functions**(): \[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

Defined in: [src/lib/model/domain/services.ts:11](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L11)

##### Returns

\[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

#### Inherited from

[`ModelService`](ModelService.md).[`functions`](ModelService.md#functions)

***

### operatorAlias

#### Get Signature

> **get** **operatorAlias**(): \[`string`, `any`\][]

Defined in: [src/lib/model/domain/services.ts:5](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L5)

##### Returns

\[`string`, `any`\][]

#### Inherited from

[`ModelService`](ModelService.md).[`operatorAlias`](ModelService.md#operatoralias)

***

### operators

#### Get Signature

> **get** **operators**(): \[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

Defined in: [src/lib/model/domain/services.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L10)

##### Returns

\[`string`, [`OperatorMetadata`](OperatorMetadata.md)\][]

#### Inherited from

[`ModelService`](ModelService.md).[`operators`](ModelService.md#operators)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addConstant`](ModelService.md#addconstant)

***

### addConvert()

> **addConvert**(`key`, `converter`): [`ExpressionConvert`](ExpressionConvert.md)

Defined in: [src/lib/expression/domain/expressions.ts:20](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L20)

#### Parameters

##### key

`string`

##### converter

[`ExpressionConverter`](ExpressionConverter.md)

#### Returns

[`ExpressionConvert`](ExpressionConvert.md)

#### Inherited from

[`ExpressionConvert`](ExpressionConvert.md).[`addConvert`](ExpressionConvert.md#addconvert)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addEnum`](ModelService.md#addenum)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addFormat`](ModelService.md#addformat)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addFunction`](ModelService.md#addfunction)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addFunctionAlias`](ModelService.md#addfunctionalias)

***

### addLibrary()

> **addLibrary**(`library`): `void`

Defined in: [src/lib/model/domain/services.ts:21](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L21)

#### Parameters

##### library

[`Library`](Library.md)

#### Returns

`void`

#### Inherited from

[`ModelService`](ModelService.md).[`addLibrary`](ModelService.md#addlibrary)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addOperator`](ModelService.md#addoperator)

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

#### Inherited from

[`ModelService`](ModelService.md).[`addOperatorAlias`](ModelService.md#addoperatoralias)

***

### build()

> **build**(`expression`, `key?`): [`Operand`](../classes/Operand.md)

Defined in: [src/lib/operand/domain/services.ts:43](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L43)

#### Parameters

##### expression

`string`

##### key?

`string`

#### Returns

[`Operand`](../classes/Operand.md)

#### Inherited from

[`OperandFacade`](OperandFacade.md).[`build`](OperandFacade.md#build)

***

### clone()

> **clone**(`source`, `key?`): [`Operand`](../classes/Operand.md)

Defined in: [src/lib/operand/domain/services.ts:35](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L35)

#### Parameters

##### source

[`Operand`](../classes/Operand.md)

##### key?

`string`

#### Returns

[`Operand`](../classes/Operand.md)

#### Inherited from

[`OperandFacade`](OperandFacade.md).[`clone`](OperandFacade.md#clone)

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

#### Inherited from

[`ExpressionConvert`](ExpressionConvert.md).[`convert`](ExpressionConvert.md#convert)

***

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

#### Inherited from

[`Executor`](Executor.md).[`eval`](Executor.md#eval)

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

#### Inherited from

[`Executor`](Executor.md).[`evalAsync`](Executor.md#evalasync)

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

#### Inherited from

[`Executor`](Executor.md).[`execute`](Executor.md#execute)

***

### getBuilder()

> **getBuilder**(`key`): [`OperandBuilder`](OperandBuilder.md)

Defined in: [src/lib/operand/domain/services.ts:40](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L40)

#### Parameters

##### key

`string`

#### Returns

[`OperandBuilder`](OperandBuilder.md)

#### Inherited from

[`OperandFacade`](OperandFacade.md).[`getBuilder`](OperandFacade.md#getbuilder)

***

### getConstantValue()

> **getConstantValue**(`name`): `any`

Defined in: [src/lib/model/domain/services.ts:22](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L22)

#### Parameters

##### name

`string`

#### Returns

`any`

#### Inherited from

[`ModelService`](ModelService.md).[`getConstantValue`](ModelService.md#getconstantvalue)

***

### getConvert()

> **getConvert**(`key`): [`ExpressionConverter`](ExpressionConverter.md)

Defined in: [src/lib/expression/domain/expressions.ts:21](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L21)

#### Parameters

##### key

`string`

#### Returns

[`ExpressionConverter`](ExpressionConverter.md)

#### Inherited from

[`ExpressionConvert`](ExpressionConvert.md).[`getConvert`](ExpressionConvert.md#getconvert)

***

### getEnum()

> **getEnum**(`name`): `any`

Defined in: [src/lib/model/domain/services.ts:24](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L24)

#### Parameters

##### name

`string`

#### Returns

`any`

#### Inherited from

[`ModelService`](ModelService.md).[`getEnum`](ModelService.md#getenum)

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

#### Inherited from

[`ModelService`](ModelService.md).[`getEnumValue`](ModelService.md#getenumvalue)

***

### getFormat()

> **getFormat**(`name`): `undefined` \| [`Format`](Format.md)

Defined in: [src/lib/model/domain/services.ts:25](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L25)

#### Parameters

##### name

`string`

#### Returns

`undefined` \| [`Format`](Format.md)

#### Inherited from

[`ModelService`](ModelService.md).[`getFormat`](ModelService.md#getformat)

***

### getFunction()

> **getFunction**(`name`): [`OperatorMetadata`](OperatorMetadata.md)

Defined in: [src/lib/model/domain/services.ts:27](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L27)

#### Parameters

##### name

`string`

#### Returns

[`OperatorMetadata`](OperatorMetadata.md)

#### Inherited from

[`ModelService`](ModelService.md).[`getFunction`](ModelService.md#getfunction)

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

#### Inherited from

[`ModelService`](ModelService.md).[`getOperator`](ModelService.md#getoperator)

***

### isConstant()

> **isConstant**(`name`): `boolean`

Defined in: [src/lib/model/domain/services.ts:30](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L30)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Inherited from

[`ModelService`](ModelService.md).[`isConstant`](ModelService.md#isconstant)

***

### isEnum()

> **isEnum**(`name`): `boolean`

Defined in: [src/lib/model/domain/services.ts:29](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L29)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Inherited from

[`ModelService`](ModelService.md).[`isEnum`](ModelService.md#isenum)

***

### isFunction()

> **isFunction**(`name`): `boolean`

Defined in: [src/lib/model/domain/services.ts:32](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/model/domain/services.ts#L32)

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Inherited from

[`ModelService`](ModelService.md).[`isFunction`](ModelService.md#isfunction)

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

#### Inherited from

[`ModelService`](ModelService.md).[`isOperator`](ModelService.md#isoperator)

***

### parameters()

> **parameters**(`expression`): [`Parameter`](Parameter.md)[]

Defined in: [src/lib/operand/domain/services.ts:41](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L41)

#### Parameters

##### expression

`string`

#### Returns

[`Parameter`](Parameter.md)[]

#### Inherited from

[`OperandFacade`](OperandFacade.md).[`parameters`](OperandFacade.md#parameters)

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

#### Inherited from

[`ModelService`](ModelService.md).[`priority`](ModelService.md#priority)

***

### subscribe()

> **subscribe**(`observer`): `void`

Defined in: [src/lib/expression/domain/expressions.ts:12](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L12)

#### Parameters

##### observer

[`ActionObserver`](../classes/ActionObserver.md)

#### Returns

`void`

#### Inherited from

[`ExpressionListener`](ExpressionListener.md).[`subscribe`](ExpressionListener.md#subscribe)

***

### type()

> **type**(`expression`): `string`

Defined in: [src/lib/operand/domain/services.ts:42](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/operand/domain/services.ts#L42)

#### Parameters

##### expression

`string`

#### Returns

`string`

#### Inherited from

[`OperandFacade`](OperandFacade.md).[`type`](OperandFacade.md#type)

***

### unsubscribe()

> **unsubscribe**(`observer`): `void`

Defined in: [src/lib/expression/domain/expressions.ts:13](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/expression/domain/expressions.ts#L13)

#### Parameters

##### observer

[`ActionObserver`](../classes/ActionObserver.md)

#### Returns

`void`

#### Inherited from

[`ExpressionListener`](ExpressionListener.md).[`unsubscribe`](ExpressionListener.md#unsubscribe)
