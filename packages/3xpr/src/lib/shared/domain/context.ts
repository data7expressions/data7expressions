import { h3lp } from 'h3lp'
import crypto from 'crypto'

export class Data {
	// eslint-disable-next-line no-useless-constructor
	public constructor (public data:any = {}, public parent?:Data) { }

	newData ():Data {
		return new Data({}, this)
	}

	getData (variable:string):any {
		if (this.data[variable] !== undefined || this.parent == null) return this.data
		const _context = this.parent.getData(variable)
		return _context || this.data
	}

	contains (name:string):boolean {
		const names = name.split('.')
		let value = this.getData(names[0])
		for (const n in names) {
			if (value[n] === undefined) return false
			value = value[n]
		}
		return true
	}

	get (name:string):any {
		const names = h3lp.obj.names(name)
		const data = this.getData(names[0])
		return h3lp.obj.getValue(data, name)
	}

	set (name:string, value:any):boolean {
		const names = h3lp.obj.names(name)
		const data = this.getData(names[0])
		return h3lp.obj.setValue(data, name, value)
	}

	init (name:string, value:any):void {
		this.data[name] = value
	}
}

export class Step {
	public values:any[] = []
	// eslint-disable-next-line no-useless-constructor
	public constructor (public readonly name:string, public readonly id:string) { }
}

export class Token {
	public id:string
	public stack:any
	public isBreak:boolean
	public listeners:string[]
	public signals:string[]

	public constructor () {
		this.id = crypto.randomUUID()
		this.stack = {}
		this.isBreak = false
		this.listeners = []
		this.signals = []
	}

	public addListener (value:string) {
		this.isBreak = true
		this.listeners.push(value)
	}

	public clearListeners () {
		this.isBreak = false
		this.listeners = []
	}

	public addSignal (value:string) {
		this.signals.push(value)
	}

	public clearSignals () {
		this.signals = []
	}
}

/** Options of one evaluation (eval, evalAsync, execute). */
export interface EvalOptions {
	/** false: `$VAR` fails and templates don't read process.env (expressions written by untrusted clients). Default true */
	env?: boolean
	/**
	 * Max loop iterations (`while`, `for`, `for … in`) of the whole evaluation, all loops together. When passed, the
	 * evaluation fails. Default: no limit. Guards against `while (true) {}` in expressions written by clients.
	 */
	maxIterations?: number
	/**
	 * When `aborted` becomes true (e.g. an AbortController's signal) the next loop iteration fails: a caller's timeout
	 * stops the evaluation. evalAsync yields to the event loop every 1000 iterations so that a timer can fire.
	 */
	signal?: { aborted: boolean }
}

export class Context {
	public data:Data
	public token: Token
	// eslint-disable-next-line no-use-before-define
	public parent?: Context
	public options: EvalOptions
	/** Loop iterations of the whole evaluation (shared with the child contexts) */
	private readonly counter: { iterations: number }
	// eslint-disable-next-line no-use-before-define
	constructor (data?:Data, token?:Token, parent?:Context, options?:EvalOptions) {
		this.data = data || new Data({})
		this.token = token || new Token()
		this.parent = parent
		this.options = options || (parent ? parent.options : {})
		this.counter = parent ? parent.counter : { iterations: 0 }
	}

	/** Called by the loops on each iteration: fails past `maxIterations` or when `signal` was aborted. */
	public iterate (): void {
		if (this.options.signal && this.options.signal.aborted) {
			throw new Error('evaluation aborted')
		}
		this.counter.iterations++
		if (this.options.maxIterations !== undefined && this.counter.iterations > this.options.maxIterations) {
			throw new Error(`the evaluation passed ${this.options.maxIterations} loop iterations (maxIterations)`)
		}
	}

	/** iterate(), and every 1000 iterations a pause so that timers and I/O run (an aborting timeout can fire). */
	public async iterateAsync (): Promise<void> {
		this.iterate()
		if (this.counter.iterations % 1000 === 0) {
			await new Promise(resolve => setTimeout(resolve, 0))
		}
	}

	public newContext ():Context {
		return new Context(this.data.newData(), this.token, this, this.options)
	}
}

/** Control flow of `return`, `break` and `continue`: thrown by their evaluators, caught by the loop or the executor. */
export class ReturnSignal {
	// eslint-disable-next-line no-useless-constructor
	public constructor (public readonly value: any) {}
}
export class BreakSignal {}
export class ContinueSignal {}

export const isControlSignal = (value: any): boolean =>
	value instanceof ReturnSignal || value instanceof BreakSignal || value instanceof ContinueSignal
