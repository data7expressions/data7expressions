/* eslint-disable no-template-curly-in-string */
import { expressions as exp } from '../../lib'

describe('system', () => {
	const context = JSON.parse('{}')
	const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

	test('uuid', () => {
		const id1 = exp.eval('uuid()', context) as string
		const id2 = exp.eval('uuid()', context) as string
		expect(typeof id1).toBe('string')
		expect(UUID_PATTERN.test(id1)).toBe(true)
		expect(id1).not.toStrictEqual(id2)
	})
})
