import { beforeEach, describe, expect, it, vi } from 'vitest';
import { installMatchMedia } from '../testing/match-media.js';

let mm: ReturnType<typeof installMatchMedia>;

beforeEach(() => {
	vi.resetModules(); // media.ts caches signals per query
	localStorage.clear();
	document.documentElement.className = '';
	mm = installMatchMedia();
});

describe('mediaQuery', () => {
	it('tracks matchMedia changes and shares one signal per query', async () => {
		const { mediaQuery } = await import('./media.js');
		const a = mediaQuery('(max-width: 10px)');
		expect(a.get()).toBe(false);
		mm.set('(max-width: 10px)', true);
		expect(a.get()).toBe(true);
		expect(mediaQuery('(max-width: 10px)')).toBe(a);
	});
});
