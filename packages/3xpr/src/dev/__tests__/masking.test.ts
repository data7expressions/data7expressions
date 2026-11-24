import { createHash, createHmac } from 'crypto'
import { expressions } from '../../lib'

// The masks of the data of a person (lambdaorm translates them to each database engine with the same result)
describe('masks', () => {
	const ev = (expression: string, data: any = {}) => expressions.eval(expression, data)

	test('mask: a quarter of each side visible, 3 at most; less than 4 characters, all *', () => {
		expect(ev('mask("flavio@x.com")')).toBe('fla******com')
		expect(ev('mask("jlopez@email.com")')).toBe('jlo**********com')
		expect(ev('mask("123456")')).toBe('1****6')
		expect(ev('mask("1234")')).toBe('1**4')
		expect(ev('mask("123")')).toBe('***')
		expect(ev('mask("")')).toBe('')
		expect(ev('mask(x)', { x: null })).toBe(null)
	})

	test('maskLeft and maskRight: all but the last or the first N', () => {
		expect(ev('maskLeft("4111111111111111", 4)')).toBe('************1111')
		expect(ev('maskLeft("123", 4)')).toBe('***')
		expect(ev('maskRight("Rita", 1)')).toBe('R***')
		expect(ev('maskRight("R", 1)')).toBe('*')
		expect(ev('maskLeft(x, 4)', { x: null })).toBe(null)
		expect(ev('maskRight(x, 1)', { x: null })).toBe(null)
	})

	test('maskEmail: the first character of the user and the domain', () => {
		expect(ev('maskEmail("flavio@x.com")')).toBe('f*****@x.com')
		expect(ev('maskEmail("a@x.com")')).toBe('a@x.com')
		expect(ev('maskEmail("not-an-email")')).toBe('************')
		expect(ev('maskEmail(x)', { x: null })).toBe(null)
	})

	test('hash: SHA-256 in hexadecimal, or HMAC-SHA256 with a key', () => {
		expect(ev('hash("flavio@x.com")')).toBe(createHash('sha256').update('flavio@x.com').digest('hex'))
		expect(ev('hash("flavio@x.com", "k")')).toBe(createHmac('sha256', 'k').update('flavio@x.com').digest('hex'))
		expect(ev('hash(x)', { x: null })).toBe(null)
	})

	test('as functions of a property', () => {
		expect(ev('email.mask()', { email: 'flavio@x.com' })).toBe('fla******com')
		expect(ev('card.maskLeft(4)', { card: '4111111111111111' })).toBe('************1111')
	})
})
