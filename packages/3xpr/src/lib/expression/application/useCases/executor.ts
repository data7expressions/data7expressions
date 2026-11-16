import { Context, ReturnSignal, BreakSignal, ContinueSignal } from '../../../shared/domain'
import { Executor } from '../../domain'
import { OperandFacade } from '../../../operand/domain'

export class ExecutorImpl implements Executor {
	// eslint-disable-next-line no-useless-constructor
	constructor (private readonly operand:OperandFacade) {}

	public eval (expression: string, context:Context): any {
		const operand = this.operand.build(expression, 'expression')
		try {
			return operand.eval(context)
		} catch (error) {
			return this.solveSignal(error)
		}
	}

	public async evalAsync (expression: string, context:Context): Promise<any> {
		const operand = this.operand.build(expression, 'expression')
		try {
			return await operand.evalAsync(context)
		} catch (error) {
			return this.solveSignal(error)
		}
	}

	public async execute (expression: string, context:Context): Promise<any> {
		const operand = this.operand.build(expression, 'task')
		return operand.evalAsync(context)
	}

	/** `return` ends the expression with its value; `break`/`continue` outside a loop are errors; anything else is rethrown. */
	private solveSignal (error: any): any {
		if (error instanceof ReturnSignal) return error.value
		if (error instanceof BreakSignal) throw new Error('break outside a loop')
		if (error instanceof ContinueSignal) throw new Error('continue outside a loop')
		throw error
	}
}
