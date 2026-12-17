import { defineConfig } from 'vitest/config'

export default defineConfig({
	resolve: {
		alias: {
			obsidian: new URL('./src/testUtils/__mocks__/obsidian.ts', import.meta.url).pathname,
		},
	},
	test: {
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
			exclude: ['src/**/__tests__/**', 'src/testUtils/**', 'src/**/*.d.ts'],
		},
	},
	optimizeDeps: {
		exclude: ['obsidian'],
	},
})
