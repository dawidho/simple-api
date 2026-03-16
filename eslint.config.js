// eslint.config.js
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import prettierPlugin from 'eslint-plugin-prettier'

export default [
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ['**/*.ts', '**/*.tsx'],
		languageOptions: {
			parserOptions: {
				project: './tsconfig.json',
				sourceType: 'module',
			},
		},
		plugins: {
			prettier: prettierPlugin,
		},
		rules: {
			semi: ['error', 'never'],
			'linebreak-style': ['error', 'unix'],
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/consistent-type-assertions': [
				'warn',
				{
					assertionStyle: 'as',
					objectLiteralTypeAssertions: 'allow-as-parameter',
				},
			],
			'prettier/prettier': 'error',
		},
	},
	{
		ignores: ['**/*.js', 'src/tests', '**/*.test.ts'],
	},
]
