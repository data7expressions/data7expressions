/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('window', () => {
	const context = JSON.parse('{"nums":[3,1,4,1,5],"vals":[1,2,3,4,5]}')

	test('rowNumber', () => {
		expect(exp.eval('rowNumber(vals)', context)).toStrictEqual([1, 2, 3, 4, 5])
		expect(exp.eval('rowNumber(nums)', context)).toStrictEqual([1, 2, 3, 4, 5])
	})

	test('rank / denseRank', () => {
		expect(exp.eval('rank(nums)', context)).toStrictEqual([3, 1, 4, 1, 5])
		expect(exp.eval('denseRank(nums)', context)).toStrictEqual([2, 1, 3, 1, 4])
	})

	test('lag / lead', () => {
		expect(exp.eval('lag(vals)', context)).toStrictEqual([null, 1, 2, 3, 4])
		expect(exp.eval('lag(vals,2)', context)).toStrictEqual([null, null, 1, 2, 3])
		expect(exp.eval('lead(vals)', context)).toStrictEqual([2, 3, 4, 5, null])
		expect(exp.eval('lead(vals,2)', context)).toStrictEqual([3, 4, 5, null, null])
	})

	test('firstValue / lastValue / nthValue', () => {
		expect(exp.eval('firstValue(nums)', context)).toStrictEqual(3)
		expect(exp.eval('lastValue(nums)', context)).toStrictEqual(5)
		expect(exp.eval('nthValue(nums,1)', context)).toStrictEqual(3)
		expect(exp.eval('nthValue(nums,2)', context)).toStrictEqual(1)
		expect(exp.eval('nthValue(nums,5)', context)).toStrictEqual(5)
		expect(exp.eval('nthValue(nums,6)', context)).toStrictEqual(null)
	})

	test('ntile', () => {
		expect(exp.eval('ntile(vals,2)', context)).toStrictEqual([1, 1, 1, 2, 2])
		expect(exp.eval('ntile(vals,5)', context)).toStrictEqual([1, 2, 3, 4, 5])
	})

	test('cumeDist / percentRank', () => {
		expect(exp.eval('cumeDist(vals)', context)).toStrictEqual([0.2, 0.4, 0.6, 0.8, 1])
		expect(exp.eval('percentRank(vals)', context)).toStrictEqual([0, 0.25, 0.5, 0.75, 1])
	})

	test('sumOver / avgOver / countOver', () => {
		expect(exp.eval('sumOver(vals)', context)).toStrictEqual([1, 3, 6, 10, 15])
		expect(exp.eval('avgOver(vals)', context)).toStrictEqual([1, 1.5, 2, 2.5, 3])
		expect(exp.eval('countOver(vals)', context)).toStrictEqual([1, 2, 3, 4, 5])
	})

	test('minOver / maxOver', () => {
		expect(exp.eval('minOver(nums)', context)).toStrictEqual([3, 1, 1, 1, 1])
		expect(exp.eval('maxOver(nums)', context)).toStrictEqual([3, 3, 4, 4, 5])
	})
})
