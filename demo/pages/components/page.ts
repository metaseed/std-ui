// Body of the components demo: each section wrapped in `<code-preview>`. The sections import `@std-ui-kit/components`
// (tokens and base styles are loaded by `index.ts`); the section files are the examples shown next to each demo.
import { t, tag, UIElement } from '@std-ui-kit/core';
import '../../shared/code-preview.js';
import theme from './sections/theme-section.ts?raw';
import buttons from './sections/buttons-section.ts?raw';
import form from './sections/form-section.ts?raw';
import dialogs from './sections/dialogs-section.ts?raw';
import snackbar from './sections/snackbar-section.ts?raw';
import navigation from './sections/navigation-section.ts?raw';
import accordion from './sections/accordion-section.ts?raw';
import menu from './sections/menu-section.ts?raw';
import layout from './sections/layout-section.ts?raw';
import fixed from './sections/fixed-section.ts?raw';

const themeFiles = { 'theme-section.ts': theme };
const buttonsFiles = { 'buttons-section.ts': buttons };
const formFiles = { 'form-section.ts': form };
const dialogsFiles = { 'dialogs-section.ts': dialogs };
const snackbarFiles = { 'snackbar-section.ts': snackbar };
const navigationFiles = { 'navigation-section.ts': navigation };
const accordionFiles = { 'accordion-section.ts': accordion };
const menuFiles = { 'menu-section.ts': menu };
const layoutFiles = { 'layout-section.ts': layout };
const fixedFiles = { 'fixed-section.ts': fixed };

@tag('demo-components-page')
export class DemoComponentsPage extends UIElement {
	protected override template() {
		return () => {
			return t`
				<code-preview .files=${themeFiles}><demo-components-theme-section></demo-components-theme-section></code-preview>
				<code-preview .files=${buttonsFiles}><demo-components-buttons-section></demo-components-buttons-section></code-preview>
				<code-preview .files=${formFiles}><demo-components-form-section></demo-components-form-section></code-preview>
				<code-preview .files=${dialogsFiles}><demo-components-dialogs-section></demo-components-dialogs-section></code-preview>
				<code-preview .files=${snackbarFiles}><demo-components-snackbar-section></demo-components-snackbar-section></code-preview>
				<code-preview .files=${navigationFiles}><demo-components-navigation-section></demo-components-navigation-section></code-preview>
				<code-preview .files=${accordionFiles}><demo-components-accordion-section></demo-components-accordion-section></code-preview>
				<code-preview .files=${menuFiles}><demo-components-menu-section></demo-components-menu-section></code-preview>
				<code-preview .files=${layoutFiles}><demo-components-layout-section></demo-components-layout-section></code-preview>
				<code-preview .files=${fixedFiles}><demo-components-fixed-section></demo-components-fixed-section></code-preview>
			`;
		};
	}
}