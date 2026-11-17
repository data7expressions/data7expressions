import { expressions } from '../../lib'

// Expressions written by clients (λORM scripts): a loop that never ends must not hang the process.

describe('maxIterations', () => {
	test('a loop under the limit runs', () => {
		expect(expressions.eval('t = 0; i = 0; while (i < 10) { t = t + i; i = i + 1; } t', {}, { maxIterations: 10 })).toBe(45)
	})
	test('while (true) fails past the limit (eval and evalAsync)', async () => {
		expect(() => expressions.eval('while (true) { x = 1; }', {}, { maxIterations: 100 })).toThrow(/passed 100 loop iterations/)
		await expect(expressions.evalAsync('while (true) { x = 1; }', {}, { maxIterations: 100 })).rejects.toThrow(/passed 100 loop iterations/)
	})
	test('for and for in count too, all loops of the evaluation together', async () => {
		await expect(expressions.evalAsync('for (i = 0; i < 1000; i += 1) { x = i; }', {}, { maxIterations: 999 })).rejects.toThrow(/maxIterations/)
		await expect(expressions.evalAsync('for (a in list) { for (b in list) { x = a + b; } }', { list: [1, 2, 3] }, { maxIterations: 10 })).rejects.toThrow(/maxIterations/)
		expect(await expressions.evalAsync('t = 0; for (a in list) { for (b in list) { t = t + 1; } } t', { list: [1, 2, 3] }, { maxIterations: 12 })).toBe(9)
	})
	test('without maxIterations there is no limit', () => {
		expect(expressions.eval('i = 0; while (i < 20000) { i = i + 1; } i')).toBe(20000)
	})
	test('each evaluation counts its own iterations', () => {
		for (let n = 0; n < 3; n++) {
			expect(expressions.eval('i = 0; while (i < 5) { i = i + 1; } i', {}, { maxIterations: 5 })).toBe(5)
		}
	})
})

describe('signal', () => {
	test('an aborted signal stops the loop at the next iteration', () => {
		const signal = { aborted: true }
		expect(() => expressions.eval('while (true) { x = 1; }', {}, { signal })).toThrow('evaluation aborted')
	})
	test('evalAsync yields to the event loop: a timeout can abort while (true)', async () => {
		const controller = new AbortController()
		setTimeout(() => controller.abort(), 20)
		await expect(expressions.evalAsync('while (true) { x = 1; }', {}, { signal: controller.signal })).rejects.toThrow('evaluation aborted')
	})
})
