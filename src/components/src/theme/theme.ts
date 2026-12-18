// Light/dark theme switching.
//
// The design tokens (`styles/tokens.css`) pick their colours with `light-dark()`, and `color-scheme` follows the
// `data-theme` attribute on the root element. This module owns that attribute:
//
//   initTheme();                 // once at startup: restores the saved choice and keeps `data-theme` in sync
//   setTheme('dark');            // 'light' | 'dark' | 'system' (follow the OS), saved for the next visit
//   theme.get();                 // 'light' | 'dark', what is applied right now (reactive)
//   themeChoice.get();           // 'light' | 'dark' | 'system', what the user picked (reactive)
import { computed, effect, state } from '@std-ui-kit/core';
import { isDark } from '../media/media.js';

export type ThemeChoice = 'system' | 'light' | 'dark';
export type AppliedTheme = 'light' | 'dark';

export interface ThemeOptions {
	/** Element that gets `data-theme`. Default `document.documentElement`. */
	root?: HTMLElement;
	/** `localStorage` key the choice is saved under. Default `std-ui.theme`. */
	storageKey?: string;
}

let storageKey = 'std-ui.theme';

const readStored = (): ThemeChoice => {
	const value = localStorage.getItem(storageKey);
	return value === 'light' || value === 'dark' ? value : 'system';
};

/** What the user picked. `system` follows the OS setting. */
export const themeChoice = state<ThemeChoice>('system');

/** The theme actually applied, resolving `system` against the OS setting. */
export const theme = computed<AppliedTheme>(() => {
	const choice = themeChoice.get();
	if (choice === 'system') return isDark.get() ? 'dark' : 'light';
	return choice;
});

/** Applies and saves a choice; `system` clears the saved value. */
export function setTheme(choice: ThemeChoice): void {
	themeChoice.set(choice);
	if (choice === 'system') localStorage.removeItem(storageKey);
	else localStorage.setItem(storageKey, choice);
}

/** Switches between light and dark (leaving `system`, if it was chosen). */
export function toggleTheme(): void {
	setTheme(theme.peek() === 'dark' ? 'light' : 'dark');
}

/**
 * Restores the saved choice and keeps `data-theme` on `root` in step with it. Call once at startup.
 * Returns the function that stops syncing.
 */
export function initTheme({ root = document.documentElement, storageKey: key }: ThemeOptions = {}): () => void {
	if (key) storageKey = key;
	themeChoice.set(readStored());
	return effect(() => {
		root.dataset.theme = theme.get();
	}) as () => void;
}
