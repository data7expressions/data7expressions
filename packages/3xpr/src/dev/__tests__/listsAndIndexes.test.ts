import { expressions } from '../../lib'

// An empty list literal, and the chain after an index (f(x)[0].name): both failed to parse before 5.3.1.

expressions.addFunction('fixture.rows(n:number):any', (n: number) => [{ name: 'a' + n, tags: ['x', 'y'] }, { name: 'b' }], { description: 'test' })
expressions.addFunction('fixture.rowsAsync(n:number):any', async (n: number) => [{ name: 'a' + n }, { name: 'b' }], { async: true, deterministic: false, description: 'test' })

describe('empty list', () => {
	test('[] and [ ] are empty lists', () => {
		expect(expressions.eval('a = []; a')).toEqual([])
		expect(expressions.eval('a = [ ]; a.push(1); a')).toEqual([1])
	})
	test('an empty list inside an object, as an argument and in a script', async () => {
		expect(expressions.eval('x = { list: [] }; x.list.length()')).toBe(0)
		expect(expressions.eval('concat([], [1])')).toEqual([1])
		expect(await expressions.evalAsync('result = []; for (p in list) { if (p > 1) { result.push(p * 10); } } result', { list: [1, 2, 3] })).toEqual([20, 30])
	})
	test('lists with elements still parse', () => {
		expect(expressions.eval('[1, 2, 3].length()')).toBe(3)
		expect(expressions.eval('[[], [1]][1][0]')).toBe(1)
	})
})

describe('the chain goes on after an index', () => {
	test('f(x)[0].name and f(x)[0].list[1]', () => {
		expect(expressions.eval('fixture.rows(1)[0].name')).toBe('a1')
		expect(expressions.eval('fixture.rows(1)[0].tags[1]')).toBe('y')
		expect(expressions.eval('fixture.rows(1)[1].name')).toBe('b')
	})
	test('a list function then an index then a property', () => {
		expect(expressions.eval('list.filter(p => p.n > 1)[0].n', { list: [{ n: 1 }, { n: 2 }, { n: 3 }] })).toBe(2)
		expect(expressions.eval('list.map(p => ({ v: p.n * 2 }))[2].v', { list: [{ n: 1 }, { n: 2 }, { n: 3 }] })).toBe(6)
	})
	test('nested indexes and properties', () => {
		expect(expressions.eval('a[1][0].x', { a: [[{ x: 1 }], [{ x: 2 }]] })).toBe(2)
		expect(expressions.eval('a.b[0].c', { a: { b: [{ c: 'ok' }] } })).toBe('ok')
	})
	test('an async function: its result indexed and chained (evalAsync, as in λORM scripts)', async () => {
		expect(await expressions.evalAsync('fixture.rowsAsync(2)[0].name')).toBe('a2')
		expect(await expressions.evalAsync('n = fixture.rowsAsync(2)[1].name; n')).toBe('b')
	})
})
