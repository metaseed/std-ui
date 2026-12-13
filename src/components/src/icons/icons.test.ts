import { describe, expect, it } from 'vitest';
import { filledIcon, icons, strokeIcon, svgIcon } from './icons.js';

describe('icons', () => {
	it('returns the inline svg of a known icon', () => {
		expect(svgIcon('menu')).toContain('<svg');
	});
	it('returns an empty string for unknown icons', () => {
		expect(svgIcon('nope')).toBe('');
	});
	it('every icon is a well formed svg', () => {
		for (const [name, s] of Object.entries(icons)) {
			expect(s, name).toMatch(/^<svg[^>]*>.*<\/svg>$/);
		}
	});
});

describe('strokeIcon and filledIcon', () => {
	it('default to a 24 unit box and a 2 unit line', () => {
		expect(strokeIcon('<path d="M0 0"/>')).toContain('viewBox="0 0 24 24"');
		expect(strokeIcon('<path d="M0 0"/>')).toContain('stroke-width="2"');
		expect(filledIcon('M0 0')).toContain('viewBox="0 0 24 24"');
	});
	it('take a viewBox, and a stroke width for stroked icons', () => {
		const stroked = strokeIcon('<path d="M0 0"/>', { viewBox: 16, strokeWidth: 1.5 });
		expect(stroked).toContain('viewBox="0 0 16 16"');
		expect(stroked).toContain('stroke-width="1.5"');
		expect(filledIcon('M0 0', { viewBox: 20 })).toContain('viewBox="0 0 20 20"');
	});
	it('always hide the icon from assistive technology and use the text colour', () => {
		for (const s of [strokeIcon(''), filledIcon('')]) {
			expect(s).toContain('aria-hidden="true"');
			expect(s).toContain('currentColor');
		}
	});
});