// Light/dark theme for the demo shell. It is the `@std-ui-kit/components` theme module (the demo dogfoods it), so the
// components page and the shell share one `data-theme`: tokens in std-theme.css and in the component tokens both follow it.
import { initTheme as initComponentsTheme, setTheme, theme } from '@std-ui-kit/components/theme';

export type ThemeMode = 'light' | 'dark';

export const currentTheme = (): ThemeMode => theme.peek();

export const applyTheme = (mode: ThemeMode): void => setTheme(mode);

/** Restores the stored choice (else the OS preference) and keeps `data-theme` on <html> in step. */
export const initTheme = (): void => {
	initComponentsTheme({ storageKey: 'std-ui-demo-theme' });
};