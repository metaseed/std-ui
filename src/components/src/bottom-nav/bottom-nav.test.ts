import { describe, expect, it } from 'vitest';

describe('bottom-nav isActive', () => {
	it('matches exact and nested paths, and "/" only exactly', async () => {
		const { isActive } = await import('./bottom-nav.js');
		expect(isActive('/', '/')).toBe(true);
		expect(isActive('/doc', '/')).toBe(false);
		expect(isActive('/doc', '/doc?id=1')).toBe(true);
		expect(isActive('/doc/edit', '/doc')).toBe(true);
		expect(isActive('/docs', '/doc')).toBe(false);
		expect(isActive(undefined, '/doc')).toBe(false);
	});
});
