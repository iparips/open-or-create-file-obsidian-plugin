import { builtinRules } from 'eslint/use-at-your-own-risk'

const CORE_RULE = builtinRules.get('max-lines-per-function')

// ESLint's max-lines-per-function, less the callbacks handed to describe. A describe only groups
// tests; an it or a hook is the test itself, so it is held to the limit like any function.
export class FunctionLengthOutsideDescribe {
	static rule = {
		meta: { ...CORE_RULE.meta, docs: { description: 'max-lines-per-function outside describe' } },
		create: (context) => CORE_RULE.create(FunctionLengthOutsideDescribe.filterReports(context)),
	}

	static filterReports(context) {
		const report = (descriptor) => {
			if (!FunctionLengthOutsideDescribe.isDescribeBlock(descriptor.node))
				context.report(descriptor)
		}
		return Object.create(context, { report: { value: report } })
	}

	static isDescribeBlock(node) {
		const call = node.parent
		if (call?.type !== 'CallExpression' || !call.arguments.includes(node)) return false
		return FunctionLengthOutsideDescribe.getRootName(call.callee) === 'describe'
	}

	// describe.each(table)(name, fn) and describe.skip(name, fn) both lead back to describe.
	static getRootName(callee) {
		if (callee.type === 'Identifier') return callee.name
		if (callee.type === 'MemberExpression')
			return FunctionLengthOutsideDescribe.getRootName(callee.object)
		if (callee.type === 'CallExpression')
			return FunctionLengthOutsideDescribe.getRootName(callee.callee)
		return null
	}
}
