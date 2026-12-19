import { defineConfig } from 'vite';
import { esbuildTs } from '../../scripts/esbuild-ts.ts';
import { resolve } from 'node:path';

// `@stdui-kit/core` is a peer: kept external (import map for ESM, `StdUI` global for IIFE).
export default defineConfig({
	plugins: [esbuildTs()],
	build: {
		outDir: 'dist/browser',
		emptyOutDir: true,
		minify: 'oxc',
		sourcemap: true,
		lib: {
			entry: resolve(import.meta.dirname, 'src/index.ts'),
			name: 'StdUIRouter',
			formats: ['es', 'iife'],
			fileName: (format) => (format === 'es' ? 'std-ui-router.min.js' : 'std-ui-router.iife.min.js'),
		},
		rollupOptions: {
			external: ['@stdui-kit/core'],
			output: { globals: { '@stdui-kit/core': 'StdUI' } },
		},
	},
});
