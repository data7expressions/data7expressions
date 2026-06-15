/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('datetime2', () => {
	const context = JSON.parse('{}')

	test('aliases', () => {
		expect(exp.eval('date("2021-09-06T14:39:11.444Z")', context)).toStrictEqual(exp.eval('toDate("2021-09-06T14:39:11.444Z")', context))
		expect(exp.eval('dayDiff("2021-09-06T14:39:11","2021-09-02T12:30:10")', context)).toStrictEqual(exp.eval('dateDiff("2021-09-06T14:39:11","2021-09-02T12:30:10")', context))
		expect(exp.eval('addMonth("2021-09-06T14:39:11.444Z",1)', context)).toStrictEqual(exp.eval('addMonths("2021-09-06T14:39:11.444Z",1)', context))
	})

	test('timeDiff', () => {
		expect(exp.eval('timeDiff("02:30:00","01:00:00")', context)).toStrictEqual('01:30:00')
		expect(exp.eval('timeDiff("01:00:00","02:30:00")', context)).toStrictEqual('01:30:00')
		expect(exp.eval('timeDiff("23:59:59","00:00:00")', context)).toStrictEqual('23:59:59')
	})

	test('monthsBetween', () => {
		expect(exp.eval('monthsBetween("2021-01-01","2021-06-01")', context)).toStrictEqual(5)
		expect(exp.eval('monthsBetween("2020-01-01","2021-01-01")', context)).toStrictEqual(12)
		expect(exp.eval('monthsBetween("2021-06-01","2021-01-01")', context)).toStrictEqual(5)
	})

	test('extract', () => {
		expect(exp.eval('extract("year","2021-09-06T14:39:11.444Z")', context)).toStrictEqual(2021)
		expect(exp.eval('extract("month","2021-09-06T14:39:11.444Z")', context)).toStrictEqual(9)
		expect(exp.eval('extract("day","2021-09-06T14:39:11.444Z")', context)).toStrictEqual(6)
		expect(exp.eval('extract("quarter","2021-09-06T14:39:11.444Z")', context)).toStrictEqual(3)
		expect(exp.eval('extract("quarter","2021-01-15")', context)).toStrictEqual(1)
		expect(exp.eval('extract("quarter","2021-12-15")', context)).toStrictEqual(4)
	})

	test('dateFormat / toChar', () => {
		expect(exp.eval('dateFormat("2021-09-06T14:39:11.444Z","%Y-%m-%d")', context)).toStrictEqual('2021-09-06')
		expect(exp.eval('dateFormat("2021-09-06T14:39:11.444Z","%d/%m/%Y")', context)).toStrictEqual('06/09/2021')
		expect(exp.eval('toChar("2021-09-06T14:39:11.444Z","%Y-%m-%d")', context)).toStrictEqual('2021-09-06')
	})

	test('lastDay', () => {
		expect(exp.eval('lastDay("2021-02-01")', context)).toStrictEqual('2021-02-28')
		expect(exp.eval('lastDay("2020-02-01")', context)).toStrictEqual('2020-02-29')
		expect(exp.eval('lastDay("2021-01-15")', context)).toStrictEqual('2021-01-31')
		expect(exp.eval('lastDay("2021-09-01")', context)).toStrictEqual('2021-09-30')
	})

	test('dayName / monthName', () => {
		expect(exp.eval('dayName("2021-09-06T14:39:11.444Z")', context)).toStrictEqual('Monday')
		expect(exp.eval('dayName("2021-09-05T14:39:11.444Z")', context)).toStrictEqual('Sunday')
		expect(exp.eval('monthName("2021-09-06T14:39:11.444Z")', context)).toStrictEqual('September')
		expect(exp.eval('monthName("2021-01-06T00:00:00.000Z")', context)).toStrictEqual('January')
	})

	test('quarter', () => {
		expect(exp.eval('quarter("2021-01-01")', context)).toStrictEqual(1)
		expect(exp.eval('quarter("2021-04-01")', context)).toStrictEqual(2)
		expect(exp.eval('quarter("2021-07-01")', context)).toStrictEqual(3)
		expect(exp.eval('quarter("2021-10-01")', context)).toStrictEqual(4)
		expect(exp.eval('quarter("2021-09-06T14:39:11.444Z")', context)).toStrictEqual(3)
	})

	test('dateTrunc', () => {
		expect(exp.eval('dateTrunc("2021-09-06T14:39:11.444Z","year")', context)).toStrictEqual('2021-01-01T00:00:00.000Z')
		expect(exp.eval('dateTrunc("2021-09-06T14:39:11.444Z","month")', context)).toStrictEqual('2021-09-01T00:00:00.000Z')
		expect(exp.eval('dateTrunc("2021-09-06T14:39:11.444Z","day")', context)).toStrictEqual('2021-09-06T00:00:00.000Z')
		expect(exp.eval('dateTrunc("2021-09-06T14:39:11.444Z","hour")', context)).toStrictEqual('2021-09-06T14:00:00.000Z')
		expect(exp.eval('dateTrunc("2021-09-06T14:39:11.444Z","minute")', context)).toStrictEqual('2021-09-06T14:39:00.000Z')
	})

	test('makeDate', () => {
		expect(exp.eval('makeDate(2021,249)', context)).toStrictEqual('2021-09-06')
		expect(exp.eval('makeDate(2021,1)', context)).toStrictEqual('2021-01-01')
		expect(exp.eval('makeDate(2020,366)', context)).toStrictEqual('2020-12-31')
	})

	test('unixTimestamp / fromUnixTime', () => {
		expect(exp.eval('unixTimestamp("1970-01-01T00:00:00Z")', context)).toStrictEqual(0)
		expect(exp.eval('unixTimestamp("1970-01-01T00:16:40Z")', context)).toStrictEqual(1000)
		expect(exp.eval('fromUnixTime(0)', context)).toStrictEqual('1970-01-01T00:00:00.000Z')
		expect(exp.eval('fromUnixTime(1000)', context)).toStrictEqual('1970-01-01T00:16:40.000Z')
	})

	test('nextDay', () => {
		// 2021-09-06 is Monday (1), next Sunday (0) is 2021-09-12
		expect(exp.eval('nextDay("2021-09-06",0)', context)).toStrictEqual('2021-09-12')
		// next Monday (1) is 2021-09-13
		expect(exp.eval('nextDay("2021-09-06",1)', context)).toStrictEqual('2021-09-13')
		// next Friday (5) is 2021-09-10
		expect(exp.eval('nextDay("2021-09-06",5)', context)).toStrictEqual('2021-09-10')
	})
})
