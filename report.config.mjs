import { TEST_FILES } from './test-files.mjs'

// What the code health report needs from this plugin. Every other setting takes its default.
export default {
	testFiles: TEST_FILES,
	// A rename or a one-statement rewrite, so lighter than a shape warning at 10.
	eslintRuleWeights: { '@typescript-eslint/naming-convention': 3, 'no-restricted-syntax': 3 },
}
