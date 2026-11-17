import { ExpressionsBuilder, exprHelper, expressions } from '../../lib'

// ExpressionsBuilder is exported: an application can have its own instance, with its own functions (λORM gives each
// Orm one, so that the orm.* functions of one don't replace another's).

describe('ExpressionsBuilder', () => {
	test('each instance has its own functions', async () => {
		const first = new ExpressionsBuilder(exprHelper).build()
		const second = new ExpressionsBuilder(exprHelper).build()
		first.addFunction('app.name():string', () => 'first', { description: 'test' })
		second.addFunction('app.name():string', () => 'second', { description: 'test' })
		expect(first.eval('app.name()')).toBe('first')
		expect(second.eval('app.name()')).toBe('second')
		expect(first).not.toBe(expressions)
		expect(first.eval('1 + 2 * 3')).toBe(7)
	})
})
