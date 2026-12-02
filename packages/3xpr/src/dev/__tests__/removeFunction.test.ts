// removeFunction: a function added with addFunction can be removed (an application that reloads its functions)
import { ExpressionsBuilder, exprHelper } from '../../lib'

describe('removeFunction', () => {
	test('removes a function and its aliases; an expression that calls it fails when it runs', () => {
		const exp = new ExpressionsBuilder(exprHelper).build()
		exp.addFunction('Crm.double(value:number):number', (value: number) => value * 2, { description: 'test', deterministic: false })
		exp.addFunctionAlias('twice', 'Crm.double')
		expect(exp.eval('Crm.double(3)')).toBe(6)
		expect(exp.eval('twice(4)')).toBe(8)
		expect(exp.removeFunction('Crm.double')).toBe(true)
		expect(exp.isFunction('Crm.double')).toBe(false)
		expect(exp.isFunction('twice')).toBe(false)
		expect(() => exp.eval('Crm.double(3)')).toThrow(/Crm.double|double/)
		expect(exp.removeFunction('Crm.double')).toBe(false)
	})
	test('by an alias, the function it refers to', () => {
		const exp = new ExpressionsBuilder(exprHelper).build()
		exp.addFunction('Crm.half(value:number):number', (value: number) => value / 2, { description: 'test', deterministic: false })
		exp.addFunctionAlias('half', 'Crm.half')
		expect(exp.removeFunction('half')).toBe(true)
		expect(exp.isFunction('Crm.half')).toBe(false)
	})
	test('it can be added again', () => {
		const exp = new ExpressionsBuilder(exprHelper).build()
		exp.addFunction('Crm.f(value:number):number', (value: number) => value + 1, { description: 'test', deterministic: false })
		expect(exp.eval('Crm.f(1)')).toBe(2)
		exp.removeFunction('Crm.f')
		exp.addFunction('Crm.f(value:number):number', (value: number) => value + 10, { description: 'test', deterministic: false })
		expect(exp.eval('Crm.f(1)')).toBe(11)
	})
})
