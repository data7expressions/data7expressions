/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'
import { createHash } from 'crypto'

describe('string2', () => {
	const context = JSON.parse('{"film":"Hello World","csv":"a,b,c,d","path":"/usr/local/bin"}')

	test('left / right', () => {
		expect(exp.eval('left("Hello World",5)', context)).toStrictEqual('Hello')
		expect(exp.eval('right("Hello World",5)', context)).toStrictEqual('World')
		expect(exp.eval('left("Hello",0)', context)).toStrictEqual('')
		expect(exp.eval('right("Hello",0)', context)).toStrictEqual('')
	})

	test('concatWs', () => {
		expect(exp.eval('concatWs(", ","Alice","Bob","Charlie")', context)).toStrictEqual('Alice, Bob, Charlie')
		expect(exp.eval('concatWs("-","a","b","c")', context)).toStrictEqual('a-b-c')
	})

	test('inStr / locate / charIndex / position aliases', () => {
		expect(exp.eval('inStr("Hello World","World")', context)).toStrictEqual(6)
		expect(exp.eval('inStr("Hello World","o")', context)).toStrictEqual(4)
		expect(exp.eval('locate("Hello World","World")', context)).toStrictEqual(6)
		expect(exp.eval('charIndex("Hello World","World")', context)).toStrictEqual(6)
		expect(exp.eval('position("Hello World","World")', context)).toStrictEqual(6)
		expect(exp.eval('inStr("Hello World","xyz")', context)).toStrictEqual(-1)
	})

	test('initCap / char aliases', () => {
		expect(exp.eval('initCap("hello world")', context)).toStrictEqual('Hello World')
		expect(exp.eval('char(68)', context)).toStrictEqual('D')
		expect(exp.eval('char(65)', context)).toStrictEqual('A')
	})

	test('repeat / space', () => {
		expect(exp.eval('repeat("ab",3)', context)).toStrictEqual('ababab')
		expect(exp.eval('repeat("x",0)', context)).toStrictEqual('')
		expect(exp.eval('space(5)', context)).toStrictEqual('     ')
		expect(exp.eval('space(0)', context)).toStrictEqual('')
	})

	test('splitPart', () => {
		expect(exp.eval('splitPart("a,b,c,d",",",1)', context)).toStrictEqual('a')
		expect(exp.eval('splitPart("a,b,c,d",",",3)', context)).toStrictEqual('c')
		expect(exp.eval('splitPart("/usr/local/bin","/",2)', context)).toStrictEqual('usr')
		expect(exp.eval('splitPart("a,b,c",",",5)', context)).toStrictEqual('')
	})

	test('translate', () => {
		expect(exp.eval('translate("hello","aeiou","12345")', context)).toStrictEqual('h2ll4')
		expect(exp.eval('translate("abc","abc","xyz")', context)).toStrictEqual('xyz')
	})

	test('ascii', () => {
		expect(exp.eval('ascii("A")', context)).toStrictEqual(65)
		expect(exp.eval('ascii("Z")', context)).toStrictEqual(90)
		expect(exp.eval('ascii("a")', context)).toStrictEqual(97)
	})

	test('soundex', () => {
		expect(exp.eval('soundex("Smith")', context)).toStrictEqual('S530')
		expect(exp.eval('soundex("Robert")', context)).toStrictEqual('R163')
		expect(exp.eval('soundex("Euler")', context)).toStrictEqual('E460')
	})

	test('md5 / sha1 / sha2', () => {
		expect(exp.eval('md5("hello")', context)).toStrictEqual('5d41402abc4b2a76b9719d911017c592')
		expect(exp.eval('sha1("hello")', context)).toStrictEqual('aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d')
		expect(exp.eval('sha2("hello")', context)).toStrictEqual(createHash('sha256').update('hello').digest('hex'))
		expect(exp.eval('sha2("hello",256)', context)).toStrictEqual(createHash('sha256').update('hello').digest('hex'))
	})

	test('regexpReplace / regexpLike', () => {
		expect(exp.eval('regexpReplace("Hello World","[aeiouAEIOU]","*")', context)).toStrictEqual('H*ll* W*rld')
		expect(exp.eval('regexpReplace("aabbcc","b+","X")', context)).toStrictEqual('aaXcc')
		expect(exp.eval('regexpLike("hello123","[a-z]+[0-9]+")', context)).toStrictEqual(true)
		expect(exp.eval('regexpLike("hello","^[0-9]+$")', context)).toStrictEqual(false)
	})

	test('regexpSubstr / regexpInstr / regexpCount', () => {
		expect(exp.eval('regexpSubstr("abc123def456","[0-9]+")', context)).toStrictEqual('123')
		expect(exp.eval('regexpSubstr("abc123def456","[0-9]+",2)', context)).toStrictEqual('456')
		expect(exp.eval('regexpSubstr("abc","[0-9]+",1)', context)).toStrictEqual('')
		expect(exp.eval('regexpInstr("abc123def456","[0-9]+")', context)).toStrictEqual(4)
		expect(exp.eval('regexpInstr("abc123def456","[0-9]+",2)', context)).toStrictEqual(10)
		expect(exp.eval('regexpCount("hello world","o")', context)).toStrictEqual(2)
		expect(exp.eval('regexpCount("aababc","a")', context)).toStrictEqual(3)
	})

	test('reverseStr', () => {
		expect(exp.eval('reverseStr("hello")', context)).toStrictEqual('olleh')
		expect(exp.eval('reverseStr("abcde")', context)).toStrictEqual('edcba')
	})
})
