import { h3lp, IReplacer } from 'h3lp'
import { Context, OperandType, Operand, IEvaluator, ReturnSignal, BreakSignal, ContinueSignal, isControlSignal } from '../../../shared/domain'
import { Evaluator, EvaluatorBuilder, EvaluatorFactory } from '../../domain'
import { ModelService } from '../../../model/domain'
import { Primitive } from 'typ3s'
import { EvaluatorFactoryImpl } from '../../application'

export class ConstEvaluator extends Evaluator {
	public eval (): any {
		if (this.operand.returnType === undefined) {
			return this.operand.name
		}
		switch (this.operand.returnType.primitive) {
		case Primitive.string:
			return this.operand.name
		case Primitive.boolean:
			return Boolean(this.operand.name)
		case Primitive.integer:
		case Primitive.decimal:
			return parseFloat(this.operand.name)
		default:
			return this.operand.name
		}
	}

	public async evalAsync (): Promise<any> {
		return Promise.resolve(this.eval())
	}

	public isAsync (): boolean {
		return false
	}
}

class ConstEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new ConstEvaluator(operand)
	}
}

export class VarEvaluator extends Evaluator {
	public eval (context: Context): any {
		return context.data.get(this.operand.name)
	}

	public async evalAsync (context: Context): Promise<any> {
		return Promise.resolve(this.eval(context))
	}

	public isAsync (): boolean {
		return false
	}
}

class VarEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new VarEvaluator(operand)
	}
}

class CallFuncEvaluator extends Evaluator {
	// eslint-disable-next-line no-useless-constructor, @typescript-eslint/no-unsafe-function-type
	public constructor (protected readonly operand: Operand, private readonly _function: Function, private readonly _isAsync: boolean) {
		super(operand)
	}

	public eval (context: Context): any {
		const args = []
		for (const child of this.operand.children) {
			args.push(child.eval(context))
		}
		return this._function(...args)
	}

	public async evalAsync (context: Context): Promise<any> {
		const args = []
		for (const child of this.operand.children) {
			args.push(await child.evalAsync(context))
		}
		return await this._function(...args)
	}

	public isAsync (): boolean {
		return this._isAsync || super.isAsync()
	}
}

class OperatorEvaluatorBuilder implements EvaluatorBuilder {
	// eslint-disable-next-line no-useless-constructor
	constructor (private readonly model: ModelService) {}

	build (operand:Operand): IEvaluator {
		const operatorMetadata = this.model.getOperator(operand.name, operand.children.length)
		if (operatorMetadata.custom) {
			return operatorMetadata.custom.clone(operand)
		} else if (operatorMetadata.function !== undefined) {
			return new CallFuncEvaluator(operand, operatorMetadata.function, operatorMetadata.async)
		} else {
			throw new Error(`Operator ${operand.name} not implemented`)
		}
	}
}

class FunctionEvaluatorBuilder implements EvaluatorBuilder {
	// eslint-disable-next-line no-useless-constructor
	constructor (private readonly model: ModelService) {}

	build (operand:Operand): IEvaluator {
		const operatorMetadata = this.model.getFunction(operand.name)
		if (operatorMetadata.custom) {
			return operatorMetadata.custom.clone(operand)
		} else if (operatorMetadata.function !== undefined) {
			return new CallFuncEvaluator(operand, operatorMetadata.function, operatorMetadata.async)
		} else {
			throw new Error(`Function ${operand.name} not implemented`)
		}
	}
}

class ChildFuncEvaluatorBuilder extends FunctionEvaluatorBuilder {}
class ArrowEvaluatorBuilder extends FunctionEvaluatorBuilder {}

export class EnvEvaluator extends Evaluator {
	public eval (context?: Context): any {
		if (context && context.options && context.options.env === false) {
			throw new Error(`environment variables are not allowed in this expression: $${this.operand.name}`)
		}
		return process.env[this.operand.name]
	}

	public async evalAsync (context?: Context): Promise<any> {
		return this.eval(context)
	}

	public isAsync (): boolean {
		return false
	}
}

class EnvEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new EnvEvaluator(operand)
	}
}

class TemplateReplacer implements IReplacer {
	// eslint-disable-next-line no-useless-constructor
	public constructor (private readonly context: Context) { }

	replace (match: string): string | undefined {
		const envAllowed = !(this.context.options && this.context.options.env === false)
		let value = envAllowed ? process.env[match] : undefined
		if (value === undefined && this.context.data) {
			value = this.context.data.get(match)
		}
		return value === undefined ? match : value
	}
}

export class TemplateEvaluator extends Evaluator {
	public eval (context: Context): any {
		return h3lp.utils.template(this.operand.name.toString(), new TemplateReplacer(context))
	}

	public async evalAsync (context: Context): Promise<any> {
		return Promise.resolve(this.eval(context))
	}

	public isAsync (): boolean {
		return false
	}
}

class TemplateEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new TemplateEvaluator(operand)
	}
}

class PropertyEvaluator extends Evaluator {
	public eval (context: Context): any {
		const value = this.operand.children[0].eval(context)
		if (value === undefined || value === null) return null
		return h3lp.obj.getValue(value, this.operand.name)
	}

	public async evalAsync (context: Context): Promise<any> {
		const value = await this.operand.children[0].evalAsync(context)
		if (value === undefined || value === null) return null
		return h3lp.obj.getValue(value, this.operand.name)
	}

	public isAsync (): boolean {
		return this.operand.children[0].isAsync()
	}
}

class PropertyEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new PropertyEvaluator(operand)
	}
}

class ListEvaluator extends Evaluator {
	public eval (context: Context): any {
		const values = []
		for (let i = 0; i < this.operand.children.length; i++) {
			values.push(this.operand.children[i].eval(context))
		}
		return values
	}

	public async evalAsync (context: Context): Promise<any> {
		return this.evalAsyncChildren(context)
	}
}

class ListEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new ListEvaluator(operand)
	}
}

class ObjEvaluator extends Evaluator {
	public eval (context: Context): any {
		const obj: { [k: string]: any } = {}
		for (const child of this.operand.children) {
			obj[child.name] = child.children[0].eval(context)
		}
		return obj
	}

	public async evalAsync (context: Context): Promise<any> {
		const obj: { [k: string]: any } = {}
		for (const child of this.operand.children) {
			obj[child.name] = await child.children[0].evalAsync(context)
		}
		return obj
	}
}

class ObjEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new ObjEvaluator(operand)
	}
}

class BlockEvaluator extends Evaluator {
	public eval (context: Context): any {
		let lastValue:any = null
		for (let i = 0; i < this.operand.children.length; i++) {
			lastValue = this.operand.children[i].eval(context)
		}
		return lastValue
	}

	public async evalAsync (context: Context): Promise<any> {
		let lastValue:any = null
		for (const child of this.operand.children) {
			lastValue = await child.evalAsync(context)
		}
		return lastValue
	}
}

class BlockEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new BlockEvaluator(operand)
	}
}

class IfEvaluator extends Evaluator {
	public eval (context: Context): any {
		const condition = this.operand.children[0].eval(context)
		if (condition) {
			const ifBlock = this.operand.children[1]
			return ifBlock.eval(context)
		} else if (this.operand.children.length > 2) {
			for (let i = 2; i < this.operand.children.length; i++) {
				if (this.operand.children[i].type === OperandType.ElseIf) {
					const elseIfCondition = this.operand.children[i].children[0].eval(context)
					if (elseIfCondition) {
						const elseIfBlock = this.operand.children[i].children[1]
						return elseIfBlock.eval(context)
					}
				} else {
					const elseBlock = this.operand.children[i]
					return elseBlock.eval(context)
				}
			}
		}
	}

	public async evalAsync (context: Context): Promise<any> {
		const condition = await this.operand.children[0].evalAsync(context)
		if (condition) {
			const ifBlock = this.operand.children[1]
			return ifBlock.evalAsync(context)
		} else if (this.operand.children.length > 2) {
			for (let i = 2; i < this.operand.children.length; i++) {
				if (this.operand.children[i].type === OperandType.ElseIf) {
					const elseIfCondition = await this.operand.children[i].children[0].evalAsync(context)
					if (elseIfCondition) {
						const elseIfBlock = this.operand.children[i].children[1]
						return elseIfBlock.evalAsync(context)
					}
				} else {
					const elseBlock = this.operand.children[i]
					return elseBlock.evalAsync(context)
				}
			}
		}
	}
}

class IfEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new IfEvaluator(operand)
	}
}

class SwitchEvaluator extends Evaluator {
	// Only the matching case runs (no fall-through); `break` inside it just ends the switch.
	public eval (context: Context): any {
		const value = this.operand.children[0].eval(context)
		for (let i = 1; i < this.operand.children.length; i++) {
			const option = this.operand.children[i]
			if ((option.type === OperandType.Case && option.name === value) || option.type === OperandType.Default) {
				try {
					return option.children[0].eval(context)
				} catch (error) {
					if (error instanceof BreakSignal) return null
					throw error
				}
			}
		}
	}

	public async evalAsync (context: Context): Promise<any> {
		const value = await this.operand.children[0].evalAsync(context)
		for (let i = 1; i < this.operand.children.length; i++) {
			const option = this.operand.children[i]
			if ((option.type === OperandType.Case && option.name === value) || option.type === OperandType.Default) {
				try {
					return await option.children[0].evalAsync(context)
				} catch (error) {
					if (error instanceof BreakSignal) return null
					throw error
				}
			}
		}
	}
}

class SwitchEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new SwitchEvaluator(operand)
	}
}

class WhileEvaluator extends Evaluator {
	public eval (context: Context): any {
		let lastValue:any = null
		const condition = this.operand.children[0]
		const block = this.operand.children[1]
		while (condition.eval(context)) {
			context.iterate()
			try {
				lastValue = block.eval(context)
			} catch (error) {
				if (error instanceof BreakSignal) break
				if (error instanceof ContinueSignal) continue
				throw error
			}
		}
		return lastValue
	}

	public async evalAsync (context: Context): Promise<any> {
		let lastValue:any = null
		const condition = this.operand.children[0]
		const block = this.operand.children[1]
		while (await condition.evalAsync(context)) {
			await context.iterateAsync()
			try {
				lastValue = await block.evalAsync(context)
			} catch (error) {
				if (error instanceof BreakSignal) break
				if (error instanceof ContinueSignal) continue
				throw error
			}
		}
		return lastValue
	}
}

class WhileEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new WhileEvaluator(operand)
	}
}

class ForEvaluator extends Evaluator {
	public eval (context: Context): any {
		let lastValue:any = null
		const initialize = this.operand.children[0]
		const condition = this.operand.children[1]
		const increment = this.operand.children[2]
		const block = this.operand.children[3]
		for (initialize.eval(context); condition.eval(context); increment.eval(context)) {
			context.iterate()
			try {
				lastValue = block.eval(context)
			} catch (error) {
				if (error instanceof BreakSignal) break
				if (error instanceof ContinueSignal) continue
				throw error
			}
		}
		return lastValue
	}

	public async evalAsync (context: Context): Promise<any> {
		let lastValue:any = null
		const initialize = this.operand.children[0]
		const condition = this.operand.children[1]
		const increment = this.operand.children[2]
		const block = this.operand.children[3]
		for (await initialize.evalAsync(context); await condition.evalAsync(context); await increment.evalAsync(context)) {
			await context.iterateAsync()
			try {
				lastValue = await block.evalAsync(context)
			} catch (error) {
				if (error instanceof BreakSignal) break
				if (error instanceof ContinueSignal) continue
				throw error
			}
		}
		return lastValue
	}
}

class ForEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new ForEvaluator(operand)
	}
}

class ForInEvaluator extends Evaluator {
	public eval (context: Context): any {
		let lastValue:any = null
		const item = this.operand.children[0]
		const list = this.operand.children[1].eval(context)
		const block = this.operand.children[2]
		for (let i = 0; i < list.length; i++) {
			const value = list[i]
			context.iterate()
			if (context) {
				context.data.set(item.name, value)
			}
			try {
				lastValue = block.eval(context)
			} catch (error) {
				if (error instanceof BreakSignal) break
				if (error instanceof ContinueSignal) continue
				throw error
			}
		}
		return lastValue
	}

	public async evalAsync (context: Context): Promise<any> {
		let lastValue:any = null
		const item = this.operand.children[0]
		const list = await this.operand.children[1].evalAsync(context)
		const block = this.operand.children[2]
		for (let i = 0; i < list.length; i++) {
			const value = list[i]
			await context.iterateAsync()
			if (context) {
				context.data.set(item.name, value)
			}
			try {
				lastValue = await block.evalAsync(context)
			} catch (error) {
				if (error instanceof BreakSignal) break
				if (error instanceof ContinueSignal) continue
				throw error
			}
		}
		return lastValue
	}
}

class ForInEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new ForInEvaluator(operand)
	}
}

export class NotImplementedEvaluator extends Evaluator {
	public eval (): any {
		throw new Error('NotImplemented')
	}

	public async evalAsync (): Promise<any> {
		throw new Error('NotImplemented')
	}

	// KeyVal, Case, Else, Catch… are evaluated by their parent: they are async when their children are
}

/** `break`, `continue` and `return` end what they're in by throwing a signal the loop (or the executor) catches. */
class SignalEvaluator extends Evaluator {
	public eval (context: Context): any {
		switch (this.operand.type) {
		case OperandType.Break: throw new BreakSignal()
		case OperandType.Continue: throw new ContinueSignal()
		default: throw new ReturnSignal(this.operand.children.length > 0 ? this.operand.children[0].eval(context) : null)
		}
	}

	public async evalAsync (context: Context): Promise<any> {
		if (this.operand.type === OperandType.Return) {
			throw new ReturnSignal(this.operand.children.length > 0 ? await this.operand.children[0].evalAsync(context) : null)
		}
		return this.eval(context)
	}
}

class BreakEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new SignalEvaluator(operand)
	}
}

class ContinueEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new SignalEvaluator(operand)
	}
}

class FuncEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

class ReturnEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new SignalEvaluator(operand)
	}
}

/** What `throw` raises: an Error as is; anything else as an Error with that message (objects keep the value in `value`). */
const toError = (value: any): Error => {
	if (value instanceof Error) return value
	const error: any = new Error(typeof value === 'string' ? value : JSON.stringify(value))
	error.value = value
	return error
}

class ThrowEvaluator extends Evaluator {
	public eval (context: Context): any {
		throw toError(this.operand.children[0].eval(context))
	}

	public async evalAsync (context: Context): Promise<any> {
		throw toError(await this.operand.children[0].evalAsync(context))
	}
}

/** try { … } catch (e) { … }: the catch receives the Error; return/break/continue go through. */
class TryEvaluator extends Evaluator {
	public eval (context: Context): any {
		try {
			return this.operand.children[0].eval(context)
		} catch (error) {
			if (isControlSignal(error)) throw error
			const catchBlock = this.setCatch(context, error)
			return catchBlock ? catchBlock.eval(context) : null
		}
	}

	public async evalAsync (context: Context): Promise<any> {
		try {
			return await this.operand.children[0].evalAsync(context)
		} catch (error) {
			if (isControlSignal(error)) throw error
			const catchBlock = this.setCatch(context, error)
			return catchBlock ? await catchBlock.evalAsync(context) : null
		}
	}

	/** Sets the catch variable and returns the catch block (undefined without catch). */
	private setCatch (context: Context, error: any): Operand | undefined {
		const catchNode = this.operand.children.find(p => p.type === OperandType.Catch)
		if (!catchNode) return undefined
		if (catchNode.children.length > 1) {
			context.data.set(catchNode.children[0].name, error)
			return catchNode.children[1]
		}
		return catchNode.children[0]
	}
}

class TryEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new TryEvaluator(operand)
	}
}

class CatchEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

class ThrowEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new ThrowEvaluator(operand)
	}
}

class DefaultEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

class CaseEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

class KeyValEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

class ElseEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

class ElseIfEvaluatorBuilder implements EvaluatorBuilder {
	build (operand:Operand): IEvaluator {
		return new NotImplementedEvaluator(operand)
	}
}

export class ExpressionEvaluatorFactoryBuilder {
	// eslint-disable-next-line no-useless-constructor
	constructor (private readonly model: ModelService) {}

	public build (): EvaluatorFactory {
		return new EvaluatorFactoryImpl()
			.add(OperandType.Const, new ConstEvaluatorBuilder())
			.add(OperandType.Var, new VarEvaluatorBuilder())
			.add(OperandType.Operator, new OperatorEvaluatorBuilder(this.model))
			.add(OperandType.CallFunc, new FunctionEvaluatorBuilder(this.model))
			.add(OperandType.ChildFunc, new ChildFuncEvaluatorBuilder(this.model))
			.add(OperandType.Arrow, new ArrowEvaluatorBuilder(this.model))
			.add(OperandType.Env, new EnvEvaluatorBuilder())
			.add(OperandType.Template, new TemplateEvaluatorBuilder())
			.add(OperandType.Property, new PropertyEvaluatorBuilder())
			.add(OperandType.List, new ListEvaluatorBuilder())
			.add(OperandType.Obj, new ObjEvaluatorBuilder())
			.add(OperandType.KeyVal, new KeyValEvaluatorBuilder())
			.add(OperandType.Block, new BlockEvaluatorBuilder())
			.add(OperandType.If, new IfEvaluatorBuilder())
			.add(OperandType.Else, new ElseEvaluatorBuilder())
			.add(OperandType.ElseIf, new ElseIfEvaluatorBuilder())
			.add(OperandType.Switch, new SwitchEvaluatorBuilder())
			.add(OperandType.While, new WhileEvaluatorBuilder())
			.add(OperandType.For, new ForEvaluatorBuilder())
			.add(OperandType.ForIn, new ForInEvaluatorBuilder())
			.add(OperandType.Break, new BreakEvaluatorBuilder())
			.add(OperandType.Continue, new ContinueEvaluatorBuilder())
			.add(OperandType.Func, new FuncEvaluatorBuilder())
			.add(OperandType.Return, new ReturnEvaluatorBuilder())
			.add(OperandType.Try, new TryEvaluatorBuilder())
			.add(OperandType.Catch, new CatchEvaluatorBuilder())
			.add(OperandType.Throw, new ThrowEvaluatorBuilder())
			.add(OperandType.Default, new DefaultEvaluatorBuilder())
			.add(OperandType.Case, new CaseEvaluatorBuilder())
	}
}
