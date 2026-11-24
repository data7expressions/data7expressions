|Function   				|Description                                   																														|
|-------------------|---------------------------------------------------------------------------------------------------------|
|capitalize					|Make the first character have upper case and the rest lower case																					|
|chr								|Get character from ASCII code																																						|
|concat concatenate	|String concatenation																																											|
|title						|Capitalize words																																													|
|lower							|Lowercase string																																													|
|lpad								|Pad the left-side of string																																							|
|ltrim							|Remove leading chars																																											|
|replace						|Searches a string for a specified value and returns a new string where the specified values are replaced	|
|match							|Returns an array containing all matches, including capturing groups, or null if no matches are found			|
|mask								|Mask sensitive data: a quarter of each side visible (3 at most), the rest *; less than 4 characters, all *	|
|maskLeft						|Mask all but the last N characters																																			|
|maskRight					|Mask all but the first N characters																																			|
|maskEmail					|Mask an email: the first character of the user and the domain																										|
|hash								|A token of a value: SHA-256 in hexadecimal, or HMAC-SHA256 with a key																						|
|parse							|Parses a text string as JSON, optionally transforming the value produced by the parse.										|
|rpad								|Pad the right-side of string																																							|
|rtrim							|Remove trailing spaces																																										|
|substr substring		|Get a substring of string																																								|
|trim								|Remove characters																																												|
|upper							|Uppercase string																																													|
|startWith					|Indicates whether a text string begins with the characters of a given text string.												|
|strCount						|Count value in source																																										|
|stringify					|Convert a JavaScript object or value to a JSON text string.																							|
|template						|Are literal strings that enable the use of embedded expression																						|
|test								|Try a match on a string. Returns true or false																														|
|isEmpty						|Evaluate if it is empty																																									|
|toString						|Convert to string																																												|
|isEmpty						|Evaluate if it is empty																																									|
|isNotEmpty					|Evaluate if it is not empty																																							|
|$ ${}					  	|Get environment variable																																									|
|length					  	|Returns the length of a string																																						|

## Examples

Context:

```js
const context = 
{ firstName: 'Juan'
, lastName: 'Lopez'
, email: 'jlopez@email.com'
, age: 44
, food: 'pizza'
, film: 'Estación central'
, a: null
, b: ''
, c: ' '
}
```

| Example                                   					| Result 																	|
|-----------------------------------------------------|-----------------------------------------|
|capitalize(food)																			|'Pizza'																	|
|chr(68)																							|'D'																			|
|concat(lastName,", ",firstName)											|'Lopez, Juan'														|
|concatenate(lastName,", ",firstName)									|'Lopez, Juan'														|
|title(film)																				|'Estación Central'												|
|lower(film)																					|'estación central'												|
|lpad(firstName,10,"_")																|'______Juan'															|
|ltrim("  a  ")																				|'a  '																		|
|replace(film,"a","*")																|'Est*ción centr*l'												|
|mask(email)																					|'jlo**********com'														|
|rpad(firstName,10,"_")																|'Juan______'															|
|rtrim("  a  ")																				|'  a'																		|
|substr(film,1,3)																			|'st'																			|
|substring(film,1,3)																	|'st'																			|
|upper(film)																					|'ESTACIÓN CENTRAL'												|
|startWith(film,"E")																	|true																			|
|strCount(film,"a")																		|2																				|
|`${firstName} is ${age} years old and likes ${food}`	|'Juan is 44 years old and likes pizza'		|
|test("5","[a-zA-Z0-9_.]+$")													|true																			|
|test("%","[a-zA-Z0-9_.]+$")													|false																		|
|isEmpty(a)																						|true																			|
|isEmpty(b)																						|true																			|
|isEmpty(c)																						|true																			|
|isEmpty(food)																				|false																		|
|$HOME																								|'/home/flavio'														|
|${USER}																							|'flavio'																	|
|concat($HOME,$USER)																	|'/home/flavioflavio'											|
|concat(${HOME},$USER)																|'/home/flavioflavio'											|
|`value of home: $HOME`																|'value of home: /home/flavio'						|
|length(email) > 10 && length(email) < 100						|true																			|
|email.length() > 10 && email.length() < 100					|true																			|
|isEmpty(b)																						|true																			|
|isNotEmpty(c)																				|false																		|
|isNotEmpty(film)																			|true																			|

## Definition

### chr

- description: Get character from ASCII code
- deterministic: true
- return: string
- params:
	- ascii: number

### strCount

- description: Count value in source
- deterministic: true
- return: number
- params:
	- source: string
	- value: string

### title

- description: Capitalize words
- deterministic: true
- return: string
- params:
	- value: string

### lower

- description: Lowercase string
- deterministic: true
- return: string
- params:
	- value: string

### lpad

- description: Pad the left-side of string
- deterministic: true
- return: string
- params:
	- value: string
	- len: number
	- pad: string

### ltrim

- description: Remove leading chars
- deterministic: true
- return: string
- params:
	- value: string

### replace

- description: The replace() method searches a string for a specified value and returns a new string where the specified values are replaced.
- deterministic: true
- return: string
- params:
	- value: string
	- source: string
	- target: string

### rpad

- description: Pad the right-side of string
- deterministic: true
- return: string
- params:
	- value: string
	- len: number
	- pad: string

### rtrim

- description: Remove trailing spaces
- deterministic: true
- return: string
- params:
	- value: string

### startWith

- description: Indicates whether a text string begins with the characters of a given text string
- deterministic: true
- return: boolean
- params:
	- value: string
	- stringSearched: string
	- position: number

### substr

- description: Get a substring of string
- deterministic: true
- return: string
- params:
	- value: string
	- from: number
	- count: number

### substring

- description: Get a substring of string
- deterministic: true
- return: string
- params:
	- value: string
	- from: number
	- count: number

### trim

- description: Remove characters
- deterministic: true
- return: string
- params:
	- value: string

### upper

- description: Uppercase string
- deterministic: true
- return: string
- params:
	- value: string

### concat

- description: String concatenation
- deterministic: true
- return: string
- params:
	- values: string

### concatenate

- description: String concatenation
- deterministic: true
- return: string
- params:
	- values: string

### capitalize

- description: Make the first character have upper case and the rest lower case
- deterministic: true
- return: string
- params:
	- value: string

### test

- description: Try a match on a string. Returns true or false.
- deterministic: true
- return: boolean
- params:
	- value: any
	- regexp: string

### match

- description: Returns an array containing all matches, including capturing groups, or null if no matches are found.
- deterministic: true
- return: boolean
- params:
	- value: string
	- regexp: string

### mask

- description: Mask sensitive data: a quarter of each side visible (3 at most), the rest *; a value of less than 4
  characters is all * (`mask("flavio@x.com")` → `fla******com`, `mask("123")` → `***`)
- deterministic: true
- return: string
- params:
	- value: string

### maskLeft

- description: Mask all but the last N characters (`maskLeft("4111111111111111", 4)` → `************1111`); a value
  of N characters or less is all *
- deterministic: true
- return: string
- params:
	- value: string
	- n: integer

### maskRight

- description: Mask all but the first N characters (`maskRight("Rita", 1)` → `R***`); a value of N characters or less
  is all *
- deterministic: true
- return: string
- params:
	- value: string
	- n: integer

### maskEmail

- description: Mask an email: the first character of the user and the domain (`maskEmail("flavio@x.com")` →
  `f*****@x.com`); a value without a user is all *
- deterministic: true
- return: string
- params:
	- value: string

### hash

- description: A token of a value: SHA-256 in hexadecimal, or HMAC-SHA256 with a key (a dictionary of the possible
  values doesn't reverse it)
- deterministic: true
- return: string
- params:
	- value: string
	- key: string (optional)

### stringify

- description: Convert a JavaScript object or value to a JSON text string.
- deterministic: true
- return: string
- params:
	- value: any

### parse

- description: Parses a text string as JSON, optionally transforming the value produced by the parse.
- deterministic: true
- return: any
- params:
	- value: string

### isEmpty

- description: Evaluate if it is empty
- deterministic: true
- return: boolean
- params:
	- value: string

### isNotEmpty

- description: Evaluate if it is not empty
- deterministic: true
- return: boolean
- params:
	- value: string

### toString

- description: convert to string
- deterministic: true
- return: string
- params:
	- value: any

### length

- description: Returns the length of a string.
- deterministic: true
- return: number
- params:
	- value: string
