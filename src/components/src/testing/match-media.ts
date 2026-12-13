import { beforeEach, vi } from 'vitest';

type Listener = (e: { matches: boolean }) => void;
/** Minimal matchMedia: `set(query, matches)` flips a query and notifies listeners. */
export function installMatchMedia() {
	const state = new Map<string, { matches: boolean; listeners: Set<Listener> }>();
	const entry = (q: string) => {
		let e = state.get(q);
		if (!e) state.set(q, (e = { matches: false, listeners: new Set() }));
		return e;
	};
	window.matchMedia = ((query: string) => ({
		get matches() {
			return entry(query).matches;
		},
		media: query,
		addEventListener: (_: string, l: Listener) => entry(query).listeners.add(l),
		removeEventListener: (_: string, l: Listener) => entry(query).listeners.delete(l),
	})) as unknown as typeof window.matchMedia;
	return {
		set(query: string, matches: boolean) {
			const e = entry(query);
			e.matches = matches;
			e.listeners.forEach((l) => l({ matches }));
		},
	};
}

