import { defineConfig, globalIgnores } from 'eslint/config'
import obsidianmd from 'eslint-plugin-obsidianmd'

export default defineConfig([
	globalIgnores(['node_modules/', 'reports/', 'coverage/', 'main.js', 'src/main.js', 'version-bump.mjs']),
	...obsidianmd.configs.recommended,
	{
		languageOptions: {
			parserOptions: {
				projectService: {
					allowDefaultProject: ['eslint.config.mjs', 'vite.config.mts', 'report.config.mjs'],
				},
			},
		},
	},
	{
		files: ['**/*.ts', '**/*.tsx'],
		rules: {
			'@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
			'@typescript-eslint/ban-ts-comment': 'off',
			'no-prototype-builtins': 'off',
			'@typescript-eslint/no-empty-function': 'off',
			// Won't fix: the declarative settings API needs Obsidian 1.13, minAppVersion is 1.5.7
			'obsidianmd/settings-tab/prefer-setting-definitions': 'off',
		},
	},
	{
		// expect(mock.method) reads a vi.fn, which binds no this
		files: ['**/__tests__/**'],
		rules: {
			'@typescript-eslint/unbound-method': 'off',
		},
	},
])
