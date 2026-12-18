import { describe, expect, it } from 'vitest';
import { state } from '@std-ui-kit/core';
import './nav-bar.js';
import { isActive } from '../bottom-nav/is-active.js';

describe('isActive', () => {
	it('matches hash links exactly', () => {
		expect(isActive('#intro', '#intro')).toBe(true);
		expect(isActive('#intro', '#other')).toBe(false);
		expect(isActive(undefined, '#intro')).toBe(false);
	});
});

describe('<ui-nav-bar>', () => {
	it('marks the current path link with aria-current=page and a current hash with location', async () => {
		const path = state('/docs/api');
		const bar = document.createElement('ui-nav-bar');
		bar.items.set([{ href: '/home', label: 'Home' }, { href: '/docs', label: 'Docs' }]);
		bar.current = path;
		document.body.append(bar);
		await bar.updateComplete;
		const links = [...bar.shadowRoot!.querySelectorAll('a')];
		expect(links.map((a) => a.getAttribute('aria-current'))).toEqual([null, 'page']);

		const hashes = document.createElement('ui-nav-bar');
		hashes.items.set([{ href: '#a', label: 'A' }, { href: '#b', label: 'B' }]);
		hashes.current = state('#b');
		document.body.append(hashes);
		await hashes.updateComplete;
		expect([...hashes.shadowRoot!.querySelectorAll('a')].map((a) => a.getAttribute('aria-current'))).toEqual([null, 'location']);
		bar.remove();
		hashes.remove();
	});
});