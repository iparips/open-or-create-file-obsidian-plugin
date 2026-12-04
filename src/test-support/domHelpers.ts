import type {} from 'obsidian'

// Obsidian installs createEl on HTMLElement.prototype at runtime; happy-dom has no equivalent
export class DomHelpers {
	static installCreateEl(): void {
		HTMLElement.prototype.createEl = function <K extends keyof HTMLElementTagNameMap>(
			this: HTMLElement,
			tag: K,
			info: DomElementInfo = {},
		): HTMLElementTagNameMap[K] {
			const el = document.createElement(tag)
			DomHelpers.applyAttributes(el, { ...info.attr, type: info.type ?? null })
			return this.appendChild(el)
		}
	}

	private static applyAttributes(el: HTMLElement, attr: DomElementInfo['attr'] = {}): void {
		Object.entries(attr)
			.filter(([, value]) => value !== null)
			.forEach(([name, value]) => el.setAttribute(name, String(value)))
	}
}

DomHelpers.installCreateEl()
