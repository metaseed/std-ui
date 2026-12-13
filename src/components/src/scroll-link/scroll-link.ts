// `linkScroll(a, b, options)`: keeps two scrolling elements at the same place. Whichever the user scrolls drives the
// other. By default the position is mirrored by proportion; give `toB` / `toA` to map positions your own way (a rendered
// preview against its source text, say). Returns the function that stops it.
//
//   const stop = linkScroll(editorScroller, previewPane, { enabled: () => linked.peek() });

export interface LinkScrollOptions {
	/** Checked on every scroll: while false the two scroll independently. Default: always on. */
	enabled?: () => boolean;
	/** The `scrollTop` for `b` while `a` is where it is; `undefined` leaves `b` alone. Default: same proportion. */
	toB?: (a: HTMLElement, b: HTMLElement) => number | undefined;
	/** The `scrollTop` for `a` while `b` is where it is; `undefined` leaves `a` alone. Default: same proportion. */
	toA?: (b: HTMLElement, a: HTMLElement) => number | undefined;
	/** How long (ms) the follower's own scroll events are taken for echoes of the driver. Default 120. */
	settle?: number;
}

/** `scrollTop` of `to` at the same fraction of its scrollable range as `from` (0 when `from` cannot scroll). */
export function proportionalTop(from: HTMLElement, to: HTMLElement): number {
	const room = from.scrollHeight - from.clientHeight;
	return room > 0 ? (from.scrollTop / room) * (to.scrollHeight - to.clientHeight) : 0;
}

export function linkScroll(a: HTMLElement, b: HTMLElement, { enabled = () => true, toB = proportionalTop, toA = proportionalTop, settle = 120 }: LinkScrollOptions = {}): () => void {
	let driver: HTMLElement | undefined;
	let release: ReturnType<typeof setTimeout> | undefined;

	const follow = (from: HTMLElement, to: HTMLElement, map: (from: HTMLElement, to: HTMLElement) => number | undefined) => () => {
		if (!enabled()) return;
		if (driver && driver !== from) return; // this scroll is the echo of the other element
		driver = from;
		clearTimeout(release);
		release = setTimeout(() => (driver = undefined), settle);
		const top = map(from, to);
		if (top !== undefined && Math.abs(to.scrollTop - top) >= 1) to.scrollTo({ top, behavior: 'instant' }); // not smooth: no chasing
	};

	const onA = follow(a, b, toB);
	const onB = follow(b, a, toA);
	a.addEventListener('scroll', onA, { passive: true });
	b.addEventListener('scroll', onB, { passive: true });
	return () => {
		clearTimeout(release);
		a.removeEventListener('scroll', onA);
		b.removeEventListener('scroll', onB);
	};
}