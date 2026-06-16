/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('numeric2', () => {
	const context = JSON.parse('{}')

	test('mod alias', () => {
		expect(exp.eval('mod(7,2)', context)).toStrictEqual(1)
		expect(exp.eval('mod(10,3)', context)).toStrictEqual(1)
		expect(exp.eval('mod(9,3)', context)).toStrictEqual(0)
	})

	test('power / sqrt', () => {
		expect(exp.eval('power(2,8)', context)).toStrictEqual(256)
		expect(exp.eval('power(3,3)', context)).toStrictEqual(27)
		expect(exp.eval('sqrt(16)', context)).toStrictEqual(4)
		expect(exp.eval('sqrt(9)', context)).toStrictEqual(3)
		expect(exp.eval('sqrt(2)', context)).toStrictEqual(Math.SQRT2)
	})

	test('rand', () => {
		const result = exp.eval('rand()', context) as number
		expect(typeof result).toBe('number')
		expect(result).toBeGreaterThanOrEqual(0)
		expect(result).toBeLessThan(1)
	})

	test('cot', () => {
		expect(exp.eval('cot(1)', context)).toStrictEqual(1 / Math.tan(1))
		expect(exp.eval('round(cot(pi()/4),10)', context)).toStrictEqual(1)
	})

	test('degrees / radians / pi', () => {
		expect(exp.eval('pi()', context)).toStrictEqual(Math.PI)
		expect(exp.eval('degrees(pi())', context)).toStrictEqual(180)
		expect(exp.eval('radians(180)', context)).toStrictEqual(Math.PI)
		expect(exp.eval('degrees(radians(45))', context)).toStrictEqual(45)
		expect(exp.eval('round(radians(degrees(1)),10)', context)).toStrictEqual(1)
	})
})
