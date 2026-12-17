import { defineConfig } from 'vitest/config'
import { TEST_FILES } from './test-files.mjs'

export default defineConfig({
	resolve: {
		alias: {
			obsidian: new URL('./src/testUtils/__mocks__/obsidian.ts', import.meta.url).pathname,
		},
	},
	test: {
		// A worktree under .claude is a second checkout, and the default glob walks
		// it: vitest reads no .gitignore, so another branch's failures land here.
		include: ['src/**/*.{test,spec}.{ts,tsx}'],
		environment: 'happy-dom',
		testTimeout: 10000,
		hookTimeout: 10000,
		teardownTimeout: 5000,
		globals: true,
		passWithNoTests: true,
		setupFiles: ['./src/testUtils/obsidianDomGlobals.ts'],
		coverage: {
			provider: 'v8',
			// json feeds the code health report; html is the page it links to.
			reporter: ['text-summary', 'json', 'html'],
			include: ['src/**/*.{ts,tsx}'],
			exclude: [...TEST_FILES, 'src/**/*.d.ts'],
		},
	},
	optimizeDeps: {
		exclude: ['obsidian'],
	},
})
