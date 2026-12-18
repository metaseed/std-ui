// The round icon button the divider controls (`<ui-splitter-scroll-sync>`, `<ui-splitter-collapse>`) render.
import { css } from '@std-ui-kit/core';

export const dividerButtonStyles = css`
	:host { display: block; }
	button {
		display: grid;
		place-items: center;
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		border: 1px solid var(--ui-divider);
		border-radius: 50%;
		background: var(--ui-surface-2);
		color: var(--ui-on-surface-muted);
		cursor: pointer;
	}
	button:hover { color: var(--ui-on-surface); }
	svg { width: 0.9rem; height: 0.9rem; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
`;
