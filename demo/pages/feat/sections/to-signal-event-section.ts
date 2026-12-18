// DOM events as signals: `fromEvent` emits the event itself; with `read` it holds `read(target)`, evaluated on subscribe and after each event.
import { t, tag, UIElement } from '@std-ui-kit/core';
import { fromEvent, type ToSignal } from '@std-ui-kit/ext';

@tag('demo-feat-to-signal-event')
export class DemoFeatToSignalEvent extends UIElement {
	#width?: ToSignal<number>;
	#click?: ToSignal<MouseEvent | null>;

	// `connect()` is untracked and re-runs on reconnect, so subscribe here and dispose via `onDisconnect()`.
	protected override connect(): void {
		const width = this.#width = fromEvent(window, 'resize', { read: (w) => w.innerWidth });
		this.onDisconnect(() => width.dispose());
		const click = this.#click = fromEvent<MouseEvent, null>(this, 'click', { initialValue: null });
		this.onDisconnect(() => click.dispose());
	}

	protected override template() {
		return () => {
			const click = this.#click?.get();
			return t`
				<div>
					<p>window width: <b>${this.#width?.get()}</b>px (resize the window)</p>
					<p>last click: <b>${click ? `${click.clientX}, ${click.clientY}` : 'none yet'}</b> (click anywhere here)</p>
				</div>
			`;
		};
	}
}

@tag('demo-feat-to-signal-event-section')
export class DemoFeatToSignalEventSection extends UIElement {
	protected override template() {
		return () => {
			return t`
				<section id="to-signal-event">
					<h2>DOM events to signals</h2>
					<p class="desc">
						<code>fromEvent(target, type, { read })</code> holds <code>read(target)</code>, evaluated on subscribe
						and after each event, so the width is right before any resize. Without <code>read</code> it holds
						the event itself, so it needs an <code>initialValue</code>. Removing the element detaches both listeners.
					</p>
					<demo-feat-to-signal-event class="demo-block"></demo-feat-to-signal-event>
				</section>
			`;
		};
	}
}
