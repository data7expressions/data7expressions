import { expressions } from '../../lib'

// Async evaluation as an expression with side effects needs it (λORM transactional scripts, listeners):
// statements run one after the other, each call awaited, an error stops the expression.

const log: string[] = []
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

expressions.addFunction('test.exec(name:string,data:any):any', async (name: string, data: any) => {
	await sleep(name.startsWith('slow') ? 30 : 1)
	log.push(name)
	if (name.startsWith('fail')) throw new Error('failed ' + name)
	return { id: name + '-id', data }
}, { async: true, description: 'async test function' })

expressions.addFunction('test.noArgs():any', async () => {
	await sleep(1)
	log.push('noArgs')
	return { id: 'noArgs-id' }
}, { async: true, description: 'async test function without arguments' })

expressions.addFunction('test.plusOne(value:number):number', async (value: number) => {
	await sleep(1)
	return value + 1
}, { async: true, description: 'async test function' })

beforeEach(() => { log.length = 0 })

describe('evalAsync: statements of a block', () => {
	test('run in order, each one sees the variables of the previous ones', async () => {
		const data: any = {}
		await expressions.evalAsync('a = test.exec("slow", {x: 1}); b = test.exec("fast", {parent: a.id});', data)
		expect(log).toEqual(['slow', 'fast'])
		expect(data.b.data.parent).toBe('slow-id')
	})

	test('the block returns the value of its last statement', async () => {
		const result = await expressions.evalAsync('a = test.exec("one", {x: 1}); b = test.exec("two", {p: a.id}); b.id')
		expect(result).toBe('two-id')
	})

	test('an async call without arguments is awaited', async () => {
		const data: any = {}
		const result = await expressions.evalAsync('a = test.noArgs(); b = a.id; b', data)
		expect(result).toBe('noArgs-id')
		expect(data.a).toEqual({ id: 'noArgs-id' })
	})

	test('if uses the value of the previous statement', async () => {
		const data: any = {}
		await expressions.evalAsync('a = test.exec("one", {x: 1}); if (a.id == "one-id") { c = "if"; } else { c = "else"; }', data)
		expect(data.c).toBe('if')
	})

	test('else if with an async condition', async () => {
		const data: any = { n: 1 }
		await expressions.evalAsync('if (n > 5) { c = "if"; } else if (test.plusOne(n) == 2) { c = "elseIf"; } else { c = "else"; }', data)
		expect(data.c).toBe('elseIf')
	})

	test('an error stops the block: the next statements never run', async () => {
		await expect(expressions.evalAsync('a = test.exec("one", {x: 1}); b = test.exec("fail", {p: a.id}); c = test.exec("never", {x: 1})'))
			.rejects.toThrow(/^failed fail$/)
		await sleep(50)
		expect(log).toEqual(['one', 'fail'])
	})
})

describe('evalAsync: values', () => {
	test('an object literal with async values', async () => {
		const result = await expressions.evalAsync('{first: test.plusOne(1), second: test.plusOne(2)}')
		expect(result).toEqual({ first: 2, second: 3 })
	})

	test('a list literal with async values', async () => {
		const result = await expressions.evalAsync('[test.plusOne(1), test.plusOne(2)]')
		expect(result).toEqual([2, 3])
	})

	test('object and list literals with async values inside an assignment', async () => {
		const data: any = {}
		await expressions.evalAsync('a = test.exec("one", {x: 1}); r = {first: a.id, second: test.exec("two", {p: a.id}).id}; l = [test.plusOne(1)]', data)
		expect(data.r).toEqual({ first: 'one-id', second: 'two-id' })
		expect(data.l).toEqual([2])
		expect(log).toEqual(['one', 'two'])
	})

	test('an async call as argument of another', async () => {
		expect(await expressions.evalAsync('test.plusOne(test.plusOne(1))')).toBe(3)
	})

	test('a property of an async result', async () => {
		expect(await expressions.evalAsync('test.exec("one", {x: 1}).id')).toBe('one-id')
	})

	test('an arithmetic operator with async operands', async () => {
		expect(await expressions.evalAsync('test.plusOne(1) + test.plusOne(2)')).toBe(5)
	})

	test('an async function with constant arguments is not run while building, and runs every time', async () => {
		expressions.build('test.exec("built", {x: 1})')
		expressions.build('test.exec("const")')
		expect(log).toEqual([])
		await expressions.evalAsync('test.exec("const")')
		await expressions.evalAsync('test.exec("const")')
		expect(log).toEqual(['const', 'const'])
	})
})

describe('evalAsync: loops keep the order', () => {
	test('for', async () => {
		await expressions.evalAsync('for (i = 0; i < items.length(); i += 1) { test.exec(items[i], {i: i}); }', { items: ['slow1', 'fast2'] })
		expect(log).toEqual(['slow1', 'fast2'])
	})

	test('for in', async () => {
		await expressions.evalAsync('for (p in items) { test.exec(p, {}); }', { items: ['slow1', 'fast2'] })
		expect(log).toEqual(['slow1', 'fast2'])
	})

	test('while', async () => {
		await expressions.evalAsync('i = 0; while (i < 2) { test.exec("w" + i, {}); i += 1; }')
		expect(log).toEqual(['w0', 'w1'])
	})

	test('each and map', async () => {
		await expressions.evalAsync('items.each(p => test.exec(p, {}))', { items: ['slow1', 'fast2'] })
		const result = await expressions.evalAsync('items.map(p => test.exec(p, {}).id)', { items: ['slow3', 'fast4'] })
		expect(log).toEqual(['slow1', 'fast2', 'slow3', 'fast4'])
		expect(result).toEqual(['slow3-id', 'fast4-id'])
	})
})

describe('empty object literal', () => {
	test('eval', () => {
		expect(expressions.eval('{}')).toEqual({})
		const data: any = {}
		expressions.eval('x = {}; y = 1', data)
		expect(data.x).toEqual({})
	})

	test('as an argument', async () => {
		expect((await expressions.evalAsync('test.exec("one", {})')).data).toEqual({})
	})
})

describe('throw, try/catch, return, break, continue', () => {
	test('throw a string rejects with that message', async () => {
		// exact message: a build error would also contain the text of the expression
		const data: any = {}
		await expect(expressions.evalAsync('a = 1; throw "not active"; b = 2', data)).rejects.toThrow(/^not active$/)
		expect(data).toEqual({ a: 1 })
		expect(() => expressions.eval('throw "sync error"')).toThrow(/^sync error$/)
		await expect(expressions.evalAsync('throw {code: "E1"}')).rejects.toMatchObject({ value: { code: 'E1' } })
	})

	test('try/catch catches the error of an async call', async () => {
		const data: any = {}
		await expressions.evalAsync('try { test.exec("fail1", {}); } catch (e) { msg = e.message; }', data)
		expect(data.msg).toBe('failed fail1')
		expressions.eval('try { throw "x"; } catch (e) { msg = e.message; }', data)
		expect(data.msg).toBe('x')
	})

	test('return ends the expression with its value', async () => {
		expect(await expressions.evalAsync('a = test.plusOne(1); if (a == 2) { return "two"; } b = test.exec("never", {}); "end"')).toBe('two')
		expect(log).toEqual([])
		expect(expressions.eval('a = 1; return a + 1; a = 5')).toBe(2)
	})

	test('break and continue', async () => {
		const data: any = { total: 0 }
		await expressions.evalAsync('for (i = 0; i < 10; i += 1) { if (i == 1) { continue; } if (i == 4) { break; } total += test.plusOne(i); }', data)
		// i = 0, 2, 3 → 1 + 3 + 4
		expect(data.total).toBe(8)
		const sync: any = { total: 0, items: [1, 2, 3, 4, 5] }
		expressions.eval('for (p in items) { if (p == 2) { continue; } if (p == 4) { break; } total += p; }', sync)
		// p = 1, 3
		expect(sync.total).toBe(4)
		const loop: any = { i: 0, n: 0 }
		expressions.eval('while (true) { i += 1; if (i > 3) { break; } n += 1; }', loop)
		expect(loop.n).toBe(3)
	})
})

describe('functions with a clock are not folded into constants', () => {
	test('now() changes between evaluations', async () => {
		const first = expressions.eval('now()')
		await sleep(15)
		expect(expressions.eval('now()')).not.toBe(first)
		const firstNextDay = expressions.eval('addDay(now(), 1)')
		await sleep(15)
		expect(expressions.eval('addDay(now(), 1)')).not.toEqual(firstNextDay)
	})
})

describe('environment variables can be disabled per evaluation', () => {
	test('$VAR is read by default and refused with env: false', async () => {
		process.env.D7E_TEST_SECRET = 's3cr3t'
		expect(expressions.eval('$D7E_TEST_SECRET')).toBe('s3cr3t')
		expect(() => expressions.eval('$D7E_TEST_SECRET', {}, { env: false })).toThrow(/environment/)
		await expect(expressions.evalAsync('$D7E_TEST_SECRET', {}, { env: false })).rejects.toThrow(/environment/)
		// templates fall back to the data, never to process.env
		// eslint-disable-next-line no-template-curly-in-string
		expect(expressions.eval('`${D7E_TEST_SECRET}`', {}, { env: false })).not.toContain('s3cr3t')
	})
})

describe('parser: statements after a block inside a block', () => {
	test('if inside for/while followed by more statements', () => {
		const data: any = { n: 0 }
		expressions.eval('for (i = 0; i < 3; i += 1) { if (i == 1) { n += 10; } n += 1; }', data)
		expect(data.n).toBe(13)
		const other: any = { n: 0 }
		expressions.eval('i = 0; while (i < 3) { i += 1; if (i == 2) { n += 10; } n += 1; }', other)
		expect(other.n).toBe(13)
	})

	test('a block ending in a block still closes', () => {
		const data: any = { b: 1, list: [1, 2, 3] }
		expect(expressions.eval('for (a in list) { if (b < 10) { b = a * b; } } b', data)).toBe(6)
	})

	test('else if', () => {
		expect(expressions.eval('if (n > 5) { c = 1; } else if (n == 1) { c = 2; } else { c = 3; } c', { n: 1 })).toBe(2)
		expect(expressions.eval('if (n > 5) { c = 1; } elseif (n == 1) { c = 2; } c', { n: 1 })).toBe(2)
	})
})

describe('control flow edge cases (eval and evalAsync give the same result)', () => {
	const both = async (expression: string, data: any = {}): Promise<any> => {
		const syncResult = expressions.eval(expression, JSON.parse(JSON.stringify(data)))
		const asyncResult = await expressions.evalAsync(expression, JSON.parse(JSON.stringify(data)))
		expect(asyncResult).toEqual(syncResult)
		return syncResult
	}

	test('switch with break and numeric cases; no fall-through', async () => {
		const expression = 'switch (x) { case 1: r = "one"; break; case 2: r = "two"; break; default: r = "other"; } r'
		expect(await both(expression, { x: 1 })).toBe('one')
		expect(await both(expression, { x: 2 })).toBe('two')
		expect(await both(expression, { x: 9 })).toBe('other')
		expect(await both('switch (x) { case "a": r = "A"; case "b": r = "B"; default: r = "o"; } r', { x: 'a' })).toBe('A')
	})

	test('break inside a switch inside a loop ends the switch, not the loop', async () => {
		expect(await both('n = 0; for (i = 0; i < 3; i += 1) { switch (i) { case 1: break; default: n += 1; } } n')).toBe(2)
	})

	test('break ends only the inner loop', async () => {
		expect(await both('n = 0; for (i = 0; i < 3; i += 1) { for (j = 0; j < 3; j += 1) { if (j == 1) { break; } n += 1; } } n')).toBe(3)
	})

	test('return inside for and for in', async () => {
		expect(await both('for (i = 0; i < 5; i += 1) { if (i == 2) { return i * 10; } } "end"')).toBe(20)
		expect(await both('for (p in list) { if (p == 3) { return p; } } -1', { list: [1, 2, 3, 4] })).toBe(3)
	})

	test('try without catch, catch without variable, rethrow from catch', async () => {
		expect(await both('try { throw "x"; } r = "after"; r')).toBe('after')
		expect(await both('try { throw "x"; } catch { r = "caught"; } r')).toBe('caught')
		expect(await both('try { try { throw "inner"; } catch (e) { throw "outer " + e.message; } } catch (e2) { r = e2.message; } r')).toBe('outer inner')
	})
})

describe('async: short-circuit and loops with async calls', () => {
	test('&& and || do not call the right side when they do not need it', async () => {
		expect(await expressions.evalAsync('r = false && test.exec("never", {}); r')).toBe(false)
		expect(await expressions.evalAsync('r = true || test.exec("never", {}); r')).toBe(true)
		expect(log).toEqual([])
		expect((await expressions.evalAsync('r = true && test.exec("yes", {}); r')).id).toBe('yes-id')
	})

	test('async call in a while condition', async () => {
		expect(await expressions.evalAsync('i = 0; while (test.plusOne(i) < 3) { i += 1; } i')).toBe(2)
	})

	test('an error inside for in stops the loop', async () => {
		await expect(expressions.evalAsync('for (p in list) { test.exec(p, {}); } "done"', { list: ['a', 'fail1', 'b'] })).rejects.toThrow(/^failed fail1$/)
		await sleep(20)
		expect(log).toEqual(['a', 'fail1'])
	})

	test('map then filter over async results', async () => {
		expect(await expressions.evalAsync('list.map(p => test.exec(p, {}).id).filter(p => p != "b-id")', { list: ['a', 'b', 'c'] })).toEqual(['a-id', 'c-id'])
	})
})

describe('addFunction', () => {
	test('a signature without parameters fails with a clear error (it used to loop forever)', () => {
		expect(() => expressions.addFunction('noSignature', () => 1, { description: 'x' })).toThrow(/invalid signature "noSignature"/)
	})
})
