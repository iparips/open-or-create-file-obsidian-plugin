// What the code health report needs from this plugin. Every other setting takes its default.
export default {
	// Tests sit in __tests__ folders, beside the shared helpers in src/testUtils.
	testFiles: [
		'src/**/__tests__/**/*.{ts,tsx}',
		'src/**/*.{test,spec}.{ts,tsx}',
		'src/testUtils/**/*.{ts,tsx}',
	],
}
