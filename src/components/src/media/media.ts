// A CSS media query as a signal.
import type { ReadableSignal } from '@stdui-kit/core';
import { fromMediaQuery } from '@stdui-kit/ext';

const cache = new Map<string, ReadableSignal<boolean>>();

/**
 * `true` while `query` matches; reactive. One shared signal (and listener) per distinct query, never disposed.
 * Where `matchMedia` is missing (tests) it never matches.
 */
export function mediaQuery(query: string): ReadableSignal<boolean> {
	let s = cache.get(query);
	if (!s) cache.set(query, (s = fromMediaQuery(query)));
	return s;
}

/** `true` on a phone-sized viewport (under 600px wide). Shared signal, read with `.get()`. */
export const isHandset: ReadableSignal<boolean> = mediaQuery('(max-width: 599.98px)');
/** `true` while the OS prefers a dark colour scheme. Shared signal, read with `.get()`. */
export const isDark: ReadableSignal<boolean> = mediaQuery('(prefers-color-scheme: dark)');
