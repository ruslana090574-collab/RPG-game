import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat();

export default [
  { ignores: ['dist/**', 'coverage/**'] },
  ...compat.extends('airbnb-base'),
  { files: ['**/*.mjs'], rules: { 'import/extensions': 'off', 'import/no-extraneous-dependencies': ['error', { devDependencies: true }] } },
];
