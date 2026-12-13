/**
 * Whether the link `href` is the current one. `current` is a path (`/doc/edit`) or, for `#hash` links, the current hash.
 * `/` only matches itself; other paths match themselves and any sub-path; query and hash in `href` are ignored;
 * a `#hash` href matches exactly. `undefined` never matches.
 */
export function isActive(current: string | undefined, href: string): boolean {
	if (current === undefined) return false;
	if (href.startsWith('#')) return current === href;
	const target = href.split(/[?#]/)[0]!;
	return target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
}