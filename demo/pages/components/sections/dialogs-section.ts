// Dialogs on the native <dialog>: `alert`, `confirm`, `panel` (bottom sheet / drawers), `modal`, `busy`.
import { state, t, tag, UIElement } from '@std-ui-kit/core';
import { alert, busy, confirm, modal, panel } from '@std-ui-kit/components/dialog';

function content(text: string, onClose: () => void): HTMLElement {
	const body = document.createElement('div');
	body.innerHTML = `<p>${text}</p>`;
	const close = document.createElement('button');
	close.type = 'button';
	close.textContent = 'Close';
	close.addEventListener('click', onClose);
	body.append(close);
	return body;
}

@tag('demo-components-dialogs-section')
export class DemoComponentsDialogsSection extends UIElement {
	readonly #answer = state('(none yet)');

	async #ask(): Promise<void> {
		this.#answer.set(String(await confirm('Delete this item?', { title: 'Confirm', ok: 'Delete', variant: 'danger' })));
	}

	#panel(placement: 'bottom' | 'start' | 'end'): void {
		const sheet = panel(content('Panel content.', () => sheet.close()), 'Panel', placement);
	}

	#modal(): void {
		const sheet = modal(content('Modal content. Snackbars shown now stay clickable.', () => sheet.close()), 'Modal');
	}

	protected override template() {
		return () => t`
			<section class="ui-root" id="dialogs">
				<h2>Dialogs</h2>
				<p>
					<button type="button" @click=${() => void alert('Hello from alert()', 'Alert')}>alert()</button>
					<button type="button" @click=${() => void this.#ask()}>confirm()</button>
					<span role="status">Last answer: ${this.#answer.get()}</span>
				</p>
				<p>
					<button type="button" @click=${() => this.#panel('bottom')}>Bottom sheet</button>
					<button type="button" @click=${() => this.#panel('start')}>Drawer (left)</button>
					<button type="button" @click=${() => this.#panel('end')}>Drawer (right)</button>
					<button type="button" @click=${() => this.#modal()}>modal()</button>
					<button type="button" @click=${() => { const done = busy('Working...'); setTimeout(done, 1500); }}>busy() 1.5 s</button>
				</p>
			</section>`;
	}
}