/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('comparison2', () => {
	const context = JSON.parse('{"a":null,"b":5,"c":"hello"}')

	test('coalesce', () => {
		expect(exp.eval('coalesce(null,null,3,4)', context)).toStrictEqual(3)
		expect(exp.eval('coalesce(null,"hello")', context)).toStrictEqual('hello')
		expect(exp.eval('coalesce(a,b)', context)).toStrictEqual(5)
		expect(exp.eval('coalesce(b,10)', context)).toStrictEqual(5)
	})

	test('nullIf', () => {
		expect(exp.eval('nullIf(5,5)', context)).toStrictEqual(null)
		expect(exp.eval('nullIf(5,6)', context)).toStrictEqual(5)
		expect(exp.eval('nullIf("a","a")', context)).toStrictEqual(null)
		expect(exp.eval('nullIf("a","b")', context)).toStrictEqual('a')
		expect(exp.eval('nullIf(b,5)', context)).toStrictEqual(null)
		expect(exp.eval('nullIf(b,10)', context)).toStrictEqual(5)
	})

	test('greatest / least', () => {
		expect(exp.eval('greatest(3,1,4,1,5,9,2)', context)).toStrictEqual(9)
		expect(exp.eval('least(3,1,4,1,5,9,2)', context)).toStrictEqual(1)
		expect(exp.eval('greatest("b","a","c")', context)).toStrictEqual('c')
		expect(exp.eval('least("b","a","c")', context)).toStrictEqual('a')
	})

	test('iif', () => {
		expect(exp.eval('iif(true,"yes","no")', context)).toStrictEqual('yes')
		expect(exp.eval('iif(false,"yes","no")', context)).toStrictEqual('no')
		expect(exp.eval('iif(1>0,"yes","no")', context)).toStrictEqual('yes')
		expect(exp.eval('iif(b>10,"big","small")', context)).toStrictEqual('small')
		expect(exp.eval('iif(b>0,"positive","non-positive")', context)).toStrictEqual('positive')
	})

	test('choose', () => {
		expect(exp.eval('choose(1,"a","b","c")', context)).toStrictEqual('a')
		expect(exp.eval('choose(2,"a","b","c")', context)).toStrictEqual('b')
		expect(exp.eval('choose(3,"a","b","c")', context)).toStrictEqual('c')
		expect(exp.eval('choose(4,"a","b","c")', context)).toStrictEqual(null)
		expect(exp.eval('choose(0,"a","b","c")', context)).toStrictEqual(null)
	})

	test('ifNull alias', () => {
		expect(exp.eval('ifNull(null,"default")', context)).toStrictEqual('default')
		expect(exp.eval('ifNull("value","default")', context)).toStrictEqual('value')
		expect(exp.eval('ifNull(a,b)', context)).toStrictEqual(5)
		expect(exp.eval('ifNull(b,99)', context)).toStrictEqual(5)
	})
})
