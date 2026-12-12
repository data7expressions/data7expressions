import { expressions } from '../../lib'

// the functions λORM (Node and lambdaorm-rust's expr3) gives the queries of JPA, evaluated in memory
describe('JPA functions', () => {
	test('parts of a time, quarter and ISO week', () => {
		expect(expressions.eval('hourOfTime("10:20:30")')).toBe(10)
		expect(expressions.eval('minuteOfTime("10:20:30")')).toBe(20)
		expect(expressions.eval('secondOfTime("10:20:30.250")')).toBe(30)
		expect(expressions.eval('secondOfTime("10:20")')).toBe(0)
		expect(expressions.eval('quarter("2024-05-06T07:08:09.000Z")')).toBe(2)
		expect(expressions.eval('week("2024-05-06T07:08:09.000Z")')).toBe(19)
		expect(expressions.eval('week("2021-01-01T12:00:00.000Z")')).toBe(53)
		expect(expressions.eval('week("2020-12-31T12:00:00.000Z")')).toBe(53)
		expect(expressions.eval('week("2024-12-30T12:00:00.000Z")')).toBe(1)
		expect(expressions.eval('week("2026-01-01T12:00:00.000Z")')).toBe(1)
		expect(expressions.eval('extract("week", "2021-01-01T12:00:00.000Z")')).toBe(53)
	})
	test('trim of characters and positionOf', () => {
		expect(expressions.eval('trim("xxabcx", "x")')).toBe('abc')
		expect(expressions.eval('ltrim("xxabcx", "x")')).toBe('abcx')
		expect(expressions.eval('rtrim("xxabcx", "x")')).toBe('xxabc')
		expect(expressions.eval('trim("  abc ")')).toBe('abc')
		expect(expressions.eval('positionOf("b", "abcb")')).toBe(2)
		expect(expressions.eval('positionOf("b", "abcb", 3)')).toBe(4)
		expect(expressions.eval('positionOf("z", "abc")')).toBe(0)
	})
	test('when and the predicates of a subquery', () => {
		expect(expressions.eval('when(1 == 1, "a", "b")')).toBe('a')
		expect(expressions.eval('when(1 == 2, "a", "b")')).toBe('b')
		expect(expressions.eval('exists(list)', { list: [1] })).toBe(true)
		expect(expressions.eval('exists(list)', { list: [] })).toBe(false)
		expect(expressions.eval('lock(list, "write")', { list: [1, 2] })).toStrictEqual([1, 2])
	})
})
