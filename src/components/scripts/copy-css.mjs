// Copies the stylesheets next to the compiled JS (`tsc` only emits .js/.d.ts), so `@std-ui-kit/components/tokens.css` and
// `@std-ui-kit/components/base.css` resolve in dist.
import fs from 'node:fs';
import path from 'node:path';

const from = path.resolve('src/styles');
const to = path.resolve('dist/esm/styles');
fs.mkdirSync(to, { recursive: true });
for (const file of fs.readdirSync(from)) {
	if (file.endsWith('.css')) fs.copyFileSync(path.join(from, file), path.join(to, file));
}