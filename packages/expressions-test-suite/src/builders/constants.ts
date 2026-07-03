import { expressions as exp } from '@data7expressions/3xpr'
import { TestSuiteRequest, IBuildTest } from '@data7expressions/h3lp'

export class ConstantsBuildTest implements IBuildTest {
	public build (): TestSuiteRequest {
		return {
			name: 'constants',
			context: {},
			cases: [{
				name: 'lab',
				func: (expression: any, context: any) => exp.eval(expression, context),
				tests: [
					'a = true',
					'a = 1',
					'pi = 3.14159',
					'musician = "Charly Garcia" ',
					'a = nvl(null,false)'
				]
			}]
		}
	}
}
