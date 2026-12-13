import { describe, expect, it } from 'vitest';
import { effect } from '../../../../reactive/effect/effect.js';
import { state } from '../../../../reactive/signal/index.js';
import { readProperty } from './defaults.js';

describe('readProperty', () => {
	it('returns a plain property as is', () => {
		const el = Object.assign(document.createElement('div'), { level: 3 });
		expect(readProperty(el, 'level')).toBe(3);
	});

	it('reads a signal-valued property untracked', () => {
		const level = state(1);
		const el = Object.assign(document.createElement('div'), { level });
		let runs = 0;
		const stop = effect(() => {
			runs++;
			expect(readProperty(el, 'level')).toBe(level.peek());
		});
		level.set(2);
		return Promise.resolve().then(() => {
			expect(runs).toBe(1); // the reader did not subscribe
			stop();
		});
	});
});