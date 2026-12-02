import { Format } from '../../shared/domain'
import { OperatorAdditionalInfo, FunctionAdditionalInfo, OperatorMetadata } from '../../operand/domain/entities'
import { Library } from './library'
export interface ModelService {
	get operatorAlias():[string, any][]
	get functionAlias():[string, any][]
	get enums(): [string, [string, any][]][]
	get formats(): [string, Format][]
	get constants(): [string, any][]
	get operators(): [string, OperatorMetadata][]
	get functions(): [string, OperatorMetadata][]
	// get namespaces(): string[]
	addEnum (name:string, values:[string, any][] | any):void
	addConstant (key:string, value:any):void
	addFormat (key:string, pattern:string):void
	addOperator (sing:string, source:any, additionalInfo: OperatorAdditionalInfo):void
	addFunction (sing:string, source:any, additionalInfo: FunctionAdditionalInfo):void
	addOperatorAlias (alias:string, reference:string):void
	addFunctionAlias (alias:string, reference:string):void
	/** changes with every add and remove: what was compiled before a change compiles again */
	get version(): number
	/** removes a function (by its name, not an alias) and the aliases that refer to it: false when it isn't there */
	removeFunction (name:string):boolean
	/** removes an alias of a function; the function stays */
	removeFunctionAlias (alias:string):boolean
	/** removes an operator: the one of that number of operands, or all of them (and then its aliases) */
	removeOperator (name:string, operands?:number):boolean
	/** removes an alias of an operator; the operator stays */
	removeOperatorAlias (alias:string):boolean
	removeEnum (name:string):boolean
	removeConstant (name:string):boolean
	removeFormat (name:string):boolean
	// addNamespace (namespace:string):void
	addLibrary (library:Library):void
	getConstantValue (name:string): any | undefined
	getEnumValue (name:string, option:string):any
	getEnum (name:string):any
	getFormat (name:string): Format | undefined
	getOperator (operator:string, operands?:number): OperatorMetadata
	getFunction (name: string): OperatorMetadata
	priority (name: string, cardinality?:number): number
	isEnum (name:string):boolean
	isConstant (name:string):boolean
	isOperator (name:string, operands?:number):boolean
	isFunction (name:string):boolean
	// isNamespace (namespace:string):boolean
}
