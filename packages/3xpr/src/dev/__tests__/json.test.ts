/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('json', () => {
	const context = JSON.parse('{"product":{"id":1,"name":"Apple","price":10},"a":{"x":1,"y":2},"b":{"y":3,"z":4},"jsonStr":"{\\"name\\":\\"Bob\\",\\"age\\":30}","items":[{"id":1,"name":"Apple"},{"id":2,"name":"Banana"}]}')

	test('jsonExtract', () => {
		expect(exp.eval('jsonExtract(product,"name")', context)).toStrictEqual('Apple')
		expect(exp.eval('jsonExtract(product,"$.name")', context)).toStrictEqual('Apple')
		expect(exp.eval('jsonExtract(product,"id")', context)).toStrictEqual(1)
		expect(exp.eval('jsonValue(product,"name")', context)).toStrictEqual('Apple')
		expect(exp.eval('jsonQuery(product,"price")', context)).toStrictEqual(10)
		expect(exp.eval('jsonExtract(product,"missing")', context)).toStrictEqual(undefined)
	})

	test('jsonContains', () => {
		expect(exp.eval('jsonContains(product,"Apple")', context)).toStrictEqual(true)
		expect(exp.eval('jsonContains(product,"Mango")', context)).toStrictEqual(false)
	})

	test('jsonMerge', () => {
		expect(exp.eval('jsonMerge(a,b)', context)).toStrictEqual({ x: 1, y: 3, z: 4 })
	})

	test('jsonRemove', () => {
		expect(exp.eval('jsonRemove(product,"price")', context)).toStrictEqual({ id: 1, name: 'Apple' })
	})

	test('jsonValid', () => {
		expect(exp.eval('jsonValid(jsonStr)', context)).toStrictEqual(true)
		expect(exp.eval('jsonValid("not valid")', context)).toStrictEqual(false)
		expect(exp.eval('jsonValid("{}")', context)).toStrictEqual(true)
	})

	test('jsonUnquote', () => {
		expect(exp.eval('jsonUnquote(jsonStr)', context)).toStrictEqual({ name: 'Bob', age: 30 })
		expect(exp.eval('jsonUnquote("plain text")', context)).toStrictEqual('plain text')
	})

	test('jsonArray / jsonObject', () => {
		expect(exp.eval('jsonArray(1,2,3)', context)).toStrictEqual([1, 2, 3])
		expect(exp.eval('jsonArray("a","b")', context)).toStrictEqual(['a', 'b'])
		expect(exp.eval('jsonObject("name","Alice","age",30)', context)).toStrictEqual({ name: 'Alice', age: 30 })
	})

	test('jsonKeys alias', () => {
		expect(exp.eval('jsonKeys(product)', context)).toStrictEqual(['id', 'name', 'price'])
	})

	test('jsonAgg / jsonArrayAgg', () => {
		expect(exp.eval('jsonAgg(items)', context)).toStrictEqual([{ id: 1, name: 'Apple' }, { id: 2, name: 'Banana' }])
		expect(exp.eval('jsonArrayAgg(items)', context)).toStrictEqual([{ id: 1, name: 'Apple' }, { id: 2, name: 'Banana' }])
	})

	test('jsonObjectAgg', () => {
		expect(exp.eval('jsonObjectAgg(items,"id","name")', context)).toStrictEqual({ 1: 'Apple', 2: 'Banana' })
	})

	test('jsonModify', () => {
		expect(exp.eval('jsonModify(product,"price",20)', context)).toStrictEqual({ id: 1, name: 'Apple', price: 20 })
		expect(exp.eval('jsonModify(product,"name","Pear")', context)).toStrictEqual({ id: 1, name: 'Pear', price: 10 })
	})
})
