/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('aggregation', () => {
	const context = JSON.parse('{"numbers":[1,2,3,4,5,2,3],"prices":[10,20,30,20,10],"flags":[true,false,true,true],"bits":[7,5,3],"words":["hello","world","hello","foo"]}')

	test('countDistinct', () => {
		expect(exp.eval('countDistinct(numbers)', context)).toStrictEqual(5)
		expect(exp.eval('countDistinct(words)', context)).toStrictEqual(3)
	})

	test('sumDistinct', () => {
		expect(exp.eval('sumDistinct(numbers)', context)).toStrictEqual(15)
		expect(exp.eval('sumDistinct(prices)', context)).toStrictEqual(60)
	})

	test('avgDistinct', () => {
		expect(exp.eval('avgDistinct(numbers)', context)).toStrictEqual(3)
		expect(exp.eval('avgDistinct(prices)', context)).toStrictEqual(20)
	})

	test('median', () => {
		expect(exp.eval('median([1,2,3,4,5])', context)).toStrictEqual(3)
		expect(exp.eval('median([1,2,3,4])', context)).toStrictEqual(2.5)
		expect(exp.eval('median([5,3,1,4,2])', context)).toStrictEqual(3)
	})

	test('percentile', () => {
		expect(exp.eval('percentileCont([1,2,3,4,5], 0.5)', context)).toStrictEqual(3)
		expect(exp.eval('percentileCont([1,2,3,4], 0.5)', context)).toStrictEqual(2.5)
		expect(exp.eval('percentileCont([1,2,3,4,5], 0.0)', context)).toStrictEqual(1)
		expect(exp.eval('percentileCont([1,2,3,4,5], 1.0)', context)).toStrictEqual(5)
		expect(exp.eval('percentileDisc([1,2,3,4,5], 0.5)', context)).toStrictEqual(3)
		expect(exp.eval('percentileDisc([1,2,3,4,5], 0.0)', context)).toStrictEqual(1)
		expect(exp.eval('percentileDisc([1,2,3,4,5], 1.0)', context)).toStrictEqual(5)
	})

	test('stdDev / variance', () => {
		expect(exp.eval('stdDev([2,4,4,4,5,5,7,9])', context)).toStrictEqual(2.138089935299395)
		expect(exp.eval('stdDevSamp([2,4,4,4,5,5,7,9])', context)).toStrictEqual(2.138089935299395)
		expect(exp.eval('stdDevPop([2,4,4,4,5,5,7,9])', context)).toStrictEqual(Math.sqrt(4))
		expect(exp.eval('variance([2,4,4,4,5,5,7,9])', context)).toStrictEqual(32 / 7)
		expect(exp.eval('varSamp([2,4,4,4,5,5,7,9])', context)).toStrictEqual(32 / 7)
		expect(exp.eval('varPop([2,4,4,4,5,5,7,9])', context)).toStrictEqual(4)
	})

	test('boolAnd / boolOr / every', () => {
		expect(exp.eval('boolAnd(flags)', context)).toStrictEqual(false)
		expect(exp.eval('every(flags)', context)).toStrictEqual(false)
		expect(exp.eval('boolAnd([true,true,true])', context)).toStrictEqual(true)
		expect(exp.eval('boolOr(flags)', context)).toStrictEqual(true)
		expect(exp.eval('boolOr([false,false,false])', context)).toStrictEqual(false)
	})

	test('bitAnd / bitOr', () => {
		expect(exp.eval('bitAnd(bits)', context)).toStrictEqual(1)
		expect(exp.eval('bitOr([1,2,4])', context)).toStrictEqual(7)
		expect(exp.eval('bitAnd([15,9])', context)).toStrictEqual(9)
		expect(exp.eval('bitOr([8,4,2,1])', context)).toStrictEqual(15)
	})

	test('groupConcat aliases', () => {
		expect(exp.eval('groupConcat(["a","b","c"],",")', context)).toStrictEqual('a,b,c')
		expect(exp.eval('stringAgg(["a","b","c"]," - ")', context)).toStrictEqual('a - b - c')
		expect(exp.eval('listAgg(["x","y"],"|")', context)).toStrictEqual('x|y')
	})
})
