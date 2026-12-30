import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
    { ignores: ['reports/'] },
    {
        files: ['**/*.js'],
        plugins: { js },
        extends: ['js/recommended'],
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.mocha,
                browser: 'readonly',
                $: 'readonly',
                $$: 'readonly',
                expect: 'readonly'
            }
        }
    }
]);
