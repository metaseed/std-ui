import type { ToSignal } from '../to-signal/types.js';
import { fromEvent, type FromEventReadOptions } from './from-event.js';

/** Stand-in where `matchMedia` is missing (SSR, tests): never matches, never fires. */
const NEVER: Pick<MediaQueryList, 'matches'> & EventTarget = Object.assign(new EventTarget(), { matches: false });

/**
 * Signal of a media query's `matches`, live. Where `matchMedia` is missing (SSR, tests) it is `false` and never changes.
 *
 * @example
 * const dark = fromMediaQuery('(prefers-color-scheme: dark)');
 * dark.get(); // true | false, updates when the OS theme flips
 */
export function fromMediaQuery(
	query: string,
	options: Omit<FromEventReadOptions<MediaQueryList, boolean>, 'read'> = {},
): ToSignal<boolean> {
	const list = typeof matchMedia === 'function' ? matchMedia(query) : (NEVER as MediaQueryList);
	return fromEvent(list, 'change', { ...options, read: l => l.matches });
}
