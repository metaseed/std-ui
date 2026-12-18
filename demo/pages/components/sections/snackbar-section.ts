// `snackbar()` messages, and the countdown pattern (nothing happens until the counter ends; the cross cancels).
import { state, t, tag, UIElement } from '@std-ui-kit/core';
import { snackbar } from '@std-ui-kit/components/snackbar';
import { undoable } from '@std-ui-kit/components/undoable';

@tag('demo-components-snackbar-section')
export class DemoComponentsSnackbarSection extends UIElement {
	readonly #visible = state(true);

	protected override template() {
		return () => t`
			<section class="ui-root" id="snackbar">
				<h2>Snackbar and undoable</h2>
				<p>
					<button type="button" @click=${() => snackbar('Saved', { variant: 'success' })}>Plain</button>
					<button type="button" @click=${() => snackbar('Item deleted', { action: { label: 'Undo', run: () => snackbar('Restored') } })}>With action</button>
					<button type="button" @click=${() => snackbar('Item deleted', { duration: 6000, showTimeout: true })}>Timeout line</button>
					<button type="button" @click=${() => snackbar('Something failed', { variant: 'danger', duration: 0 })}>Sticky error</button>
				</p>
				<p>
					<button type="button" class="danger" @click=${() => snackbar('Deleting "Demo item"', { countdown: { seconds: 6, onExpire: () => snackbar('Deleted (demo)'), onCancel: () => snackbar('Cancelled') } })}>Delete with countdown</button>
				</p>
				<p>
					<button type="button" class="danger" .hidden=${!this.#visible.get()} @click=${() => undoable('Demo item removed', {
						seconds: 5,
						hide: () => this.#visible.set(false),
						restore: () => this.#visible.set(true),
						commit: async () => { await new Promise((resolve) => setTimeout(resolve, 300)); },
					})}>undoable(): remove demo item</button>
					<span class="hint" .hidden=${this.#visible.get()}>Hidden, waiting for the countdown...</span>
				</p>
			</section>`;
	}
}