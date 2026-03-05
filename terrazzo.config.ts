import { defineConfig } from '@terrazzo/cli';
import css from '@terrazzo/plugin-css';

export default defineConfig({
  tokens: ['./tokens.resolver.json'],
  plugins: [
    css(
      {
        filename: "index.css",
        baseScheme: "light dark",
        modeSelectors: [
          {
            mode: "light",
            selectors: [
              "@media (prefers-color-scheme: light)"
            ],
            scheme: "light",
          },
          {
            mode: "dark",
            selectors: [
              "@media (prefers-color-scheme: dark)"
            ],
            scheme: "dark",
          },
          {
            mode: "light",
            selectors: [
              '[data-theme="light"]'
            ],
            scheme: "light",
          },
          {
            mode: "dark",
            selectors: [
              '[data-theme="dark"]'
            ],
            scheme: "dark",
          },
          {
            mode: "lets-ui",
            selectors: [
              '[data-brand="lets-ui"]'
            ],
          },
          {
            mode: "brand-b",
            selectors: [
              '[data-brand="brand-b"]'
            ],
          },
        ],
      }
    ),
  ],
  outDir: './dist/',
  lint: {
    /** @see https://terrazzo.app/docs/linting */
    build: {
      enabled: true,
    },
    rules: {
      'core/valid-color': 'error',
      'core/valid-dimension': 'error',
      'core/valid-font-family': 'error',
      'core/valid-font-weight': 'error',
      'core/valid-duration': 'error',
      'core/valid-cubic-bezier': 'error',
      'core/valid-number': 'error',
      'core/valid-link': 'error',
      'core/valid-boolean': 'error',
      'core/valid-string': 'error',
      'core/valid-stroke-style': 'error',
      'core/valid-border': 'error',
      'core/valid-transition': 'error',
      'core/valid-shadow': 'error',
      'core/valid-gradient': 'error',
      'core/valid-typography': 'error',
      'core/consistent-naming': 'warn',
    },
  },
});
