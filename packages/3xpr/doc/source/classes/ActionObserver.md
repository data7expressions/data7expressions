[**Expressions**](../README.md)

***

[Expressions](../README.md) / ActionObserver

# Class: `abstract` ActionObserver

Defined in: [src/lib/shared/domain/observer.ts:8](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/observer.ts#L8)

## Constructors

### Constructor

> **new ActionObserver**(`condition?`): `ActionObserver`

Defined in: [src/lib/shared/domain/observer.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/observer.ts#L10)

#### Parameters

##### condition?

`string`

#### Returns

`ActionObserver`

## Properties

### condition?

> `readonly` `optional` **condition**: `string`

Defined in: [src/lib/shared/domain/observer.ts:10](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/observer.ts#L10)

## Methods

### after()

> `abstract` **after**(`args`): `void`

Defined in: [src/lib/shared/domain/observer.ts:12](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/observer.ts#L12)

#### Parameters

##### args

[`ActionObserverArgs`](../interfaces/ActionObserverArgs.md)

#### Returns

`void`

***

### before()

> `abstract` **before**(`args`): `void`

Defined in: [src/lib/shared/domain/observer.ts:11](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/observer.ts#L11)

#### Parameters

##### args

[`ActionObserverArgs`](../interfaces/ActionObserverArgs.md)

#### Returns

`void`

***

### error()

> `abstract` **error**(`args`): `void`

Defined in: [src/lib/shared/domain/observer.ts:13](https://github.com/data7expressions/3xpr/blob/6549fa911cfe05a023039105762d7f00ccd713ee/src/lib/shared/domain/observer.ts#L13)

#### Parameters

##### args

[`ActionObserverArgs`](../interfaces/ActionObserverArgs.md)

#### Returns

`void`
