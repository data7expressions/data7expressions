import { expressions } from '../../lib'

// "" used to swallow the rest of the expression: the opening quote was taken as an escape of the closing one
describe('empty string literal', () => {
	test('"" is an empty string', () => {
		expect(expressions.eval('""')).toBe('')
		expect(expressions.eval('\'\'')).toBe('')
	})

	test('compare with an empty string', () => {
		expect(expressions.eval('x == ""', { x: '' })).toBe(true)
		expect(expressions.eval('x == ""', { x: 'a' })).toBe(false)
		expect(expressions.eval('x != "" && y == 1', { x: 'a', y: 1 })).toBe(true)
	})

	test('empty strings as arguments and in lists', () => {
		expect(expressions.eval('concat("", "a", "")')).toBe('a')
		expect(expressions.eval('["", "b", ""]')).toEqual(['', 'b', ''])
		expect(expressions.eval('{a: "", b: 1}')).toEqual({ a: '', b: 1 })
	})

	test('doubled quotes inside a string keep working as before', () => {
		expect(expressions.eval('"a""b"')).toBe('a""b')
	})
})
