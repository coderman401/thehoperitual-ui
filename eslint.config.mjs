import angular from 'angular-eslint';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['.angular/**', 'dist/**', 'out-tsc/**', 'coverage/**'] },
  {
    files: ['projects/core/**/*.{ts,cts}'],
    languageOptions: { parser: tseslint.parser },
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: "Decorator[expression.callee.name=/^(Input|Output|HostBinding|HostListener)$/]",
          message: 'Use signal inputs and outputs or decorator host metadata.',
        },
      ],
      'no-restricted-imports': ['error', { paths: ['@angular/animations', '@thehoperitual/ui/primitives'] }],
    },
  },
  {
    files: ['projects/docs/**/*.ts'],
    languageOptions: { parser: tseslint.parser },
    processor: angular.processInlineTemplates,
    rules: {
      'no-restricted-imports': ['error', { paths: ['@angular/animations', '@thehoperitual/ui/primitives'] }],
    },
  },
  ...angular.configs.templateRecommended.map((config) => ({ ...config, files: ['projects/**/*.html'] })),
];
