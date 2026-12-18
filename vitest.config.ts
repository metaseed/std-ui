import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { esbuildTs } from './scripts/esbuild-ts.ts';

export default defineConfig({
	oxc: false,
	plugins: [esbuildTs()],
	resolve: {
		alias: {
			'@std-ui-kit/core': fileURLToPath(new URL('./src/core/src/index.ts', import.meta.url)),
			'@std-ui-kit/ext': fileURLToPath(new URL('./src/ext/src/index.ts', import.meta.url)),
			'@std-ui-kit/components': fileURLToPath(new URL('./src/components/src', import.meta.url)),
		},
	},
	test: {
		environment: 'jsdom',
		include: ['src/core/**/*.test.ts', 'src/ext/**/*.test.ts', 'src/router/**/*.test.ts', 'src/components/**/*.test.ts', 'demo/**/*.test.ts'],
		// Both sides of a comparison pay the same module-runner getter cost, so the warning only adds noise.
		benchmark: { suppressExportGetterWarnings: true },
	},
});