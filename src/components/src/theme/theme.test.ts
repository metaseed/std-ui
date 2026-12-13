import { beforeEach, describe, expect, it, vi } from 'vitest';
import { installMatchMedia } from '../testing/match-media.js';

let mm: ReturnType<typeof installMatchMedia>;

beforeEach(() => {
	vi.resetModules(); // media.ts caches signals per query
	localStorage.clear();
	document.documentElement.className = '';
	mm = installMatchMedia();
});

describe('theme', () => {
	it('follows the system until a choice is made, then persists it', async () => {
		const { initTheme, setTheme, theme } = await import('./theme.js');
		initTheme();
		expect(theme.get()).toBe('light');
		mm.set('(prefers-color-scheme: dark)', true);
		expect(theme.get()).toBe('dark');

		setTheme('light');
		expect(theme.get()).toBe('light');
		expect(localStorage.getItem('std-ui.theme')).toBe('light');

		setTheme('system');
		expect(localStorage.getItem('std-ui.theme')).toBeNull();
		expect(theme.get()).toBe('dark');
	});

	it('sets data-theme on the root element', async () => {
		const { initTheme, setTheme } = await import('./theme.js');
		initTheme();
		setTheme('dark');
		await Promise.resolve(); // effects flush in a microtask
		await Promise.resolve();
		expect(document.documentElement.dataset.theme).toBe('dark');
		setTheme('light');
		await Promise.resolve();
		await Promise.resolve();
		expect(document.documentElement.dataset.theme).toBe('light');
	});

	it('saves under a custom storage key', async () => {
		const { initTheme, setTheme } = await import('./theme.js');
		initTheme({ storageKey: 'my-app.theme' });
		setTheme('dark');
		expect(localStorage.getItem('my-app.theme')).toBe('dark');
		expect(localStorage.getItem('std-ui.theme')).toBeNull();
	});

	it('toggles between light and dark', async () => {
		const { initTheme, setTheme, toggleTheme, theme } = await import('./theme.js');
		initTheme();
		setTheme('light');
		toggleTheme();
		expect(theme.get()).toBe('dark');
		toggleTheme();
		expect(theme.get()).toBe('light');
	});

	it('restores a stored choice on init', async () => {
		localStorage.setItem('std-ui.theme', 'dark');
		const { initTheme, theme } = await import('./theme.js');
		initTheme();
		expect(theme.get()).toBe('dark');
	});
});
