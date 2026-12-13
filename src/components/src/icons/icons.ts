// Built-in icon set: inline SVG strings (24x24, stroke based, `currentColor`), so no icon request ever leaves the page
// and no icon font is loaded. Use them in templates with `unsafeHtml(svgIcon('trash'))`, or through `<ui-icon-button>`.
// Add your own with `registerIcons({ name: '<svg ...>' })`.
/** Options of `strokeIcon` and `filledIcon`. Colour and size are not options: they come from the CSS (`currentColor`, the box the icon sits in). */
export interface IconOptions {
	/** Side of the square drawing area the paths are drawn in, e.g. 16 or 20 for icon sets that are not 24 units. Default 24. */
	viewBox?: number;
}

/** Options of `strokeIcon`. */
export interface StrokeIconOptions extends IconOptions {
	/** Line width in drawing units. Default 2. */
	strokeWidth?: number;
}

/** A stroked icon from the inner SVG markup (paths, circles...), in `currentColor`: for `registerIcons`. */
export const strokeIcon = (body: string, { viewBox = 24, strokeWidth = 2 }: StrokeIconOptions = {}): string =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBox} ${viewBox}" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

/** A filled (Material style) icon from one path `d`, in `currentColor`: for `registerIcons`. */
export const filledIcon = (d: string, { viewBox = 24 }: IconOptions = {}): string =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBox} ${viewBox}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

const builtIn: Record<string, string> = {
	menu: strokeIcon('<path d="M4 6h16M4 12h16M4 18h16"/>'),
	close: strokeIcon('<path d="M6 6l12 12M18 6L6 18"/>'),
	search: strokeIcon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
	home: strokeIcon('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
	edit: strokeIcon('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
	save: strokeIcon('<path d="M5 3h12l2 2v16H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>'),
	back: strokeIcon('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
	forward: strokeIcon('<path d="M5 12h14M13 6l6 6-6 6"/>'),
	plus: strokeIcon('<path d="M12 5v14M5 12h14"/>'),
	check: strokeIcon('<path d="M5 12l5 5L20 7"/>'),
	copy: strokeIcon('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>'),
	user: strokeIcon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
	'chevron-right': strokeIcon('<path d="M9 6l6 6-6 6"/>'),
	'chevron-down': strokeIcon('<path d="M6 9l6 6 6-6"/>'),
	'arrow-up': strokeIcon('<path d="M12 19V5M5 12l7-7 7 7"/>'),
	sun: strokeIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'),
	trash: strokeIcon('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
	'arrow-left': strokeIcon('<path d="M19 12H5M12 5l-7 7 7 7"/>'),
	undo: strokeIcon('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
	redo: strokeIcon('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
	eye: strokeIcon('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
	refresh: strokeIcon('<path d="M20 11a8 8 0 0 0-14-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4l2-2"/><path d="M20 20v-5h-5"/>'),
	external: strokeIcon('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
	moon: strokeIcon('<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>'),
};

/** All icons by name: the built-in set plus anything added with `registerIcons`. */
export const icons: Record<string, string> = { ...builtIn };

/** Adds or replaces icons. Values are complete `<svg>` strings; use `currentColor` so they follow the text colour. */
export function registerIcons(extra: Record<string, string>): void {
	Object.assign(icons, extra);
}

/** An inline `<svg>` string for `name` (empty when unknown), for templates: `unsafeHtml(svgIcon('trash'))`. */
export const svgIcon = (name: string): string => icons[name] ?? '';

/** Whether an icon called `name` exists. */
export const hasIcon = (name: string): boolean => name in icons;