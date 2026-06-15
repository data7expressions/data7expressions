/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('statistical', () => {
	const context = JSON.parse('{"x":[1,2,3,4,5],"y":[2,4,6,8,10],"yNeg":[10,8,6,4,2]}')

	test('corr', () => {
		expect(exp.eval('corr(x,y)', context)).toStrictEqual(1)
		expect(exp.eval('corr(x,yNeg)', context)).toStrictEqual(-1)
		expect(exp.eval('corr([1],[1])', context)).toStrictEqual(0)
	})

	test('covarPop / covarSamp', () => {
		expect(exp.eval('covarPop(x,y)', context)).toStrictEqual(4)
		expect(exp.eval('covarSamp(x,y)', context)).toStrictEqual(5)
	})

	test('regrSlope / regrIntercept', () => {
		expect(exp.eval('regrSlope(y,x)', context)).toStrictEqual(2)
		expect(exp.eval('regrIntercept(y,x)', context)).toStrictEqual(0)
		expect(exp.eval('regrSlope(yNeg,x)', context)).toStrictEqual(-2)
		expect(exp.eval('regrIntercept(yNeg,x)', context)).toStrictEqual(12)
	})
})
