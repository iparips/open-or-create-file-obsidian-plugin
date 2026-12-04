import type {} from 'obsidian'

// Obsidian installs these DOM globals at runtime; happy-dom has no equivalent
export class ObsidianDomGlobals {
	static installActiveDocument(): void {
		window.activeDocument = document
	}

	static installCreateEl(): void {
		HTMLElement.prototype.createEl = function <K extends keyof HTMLElementTagNameMap>(
			this: HTMLElement,
			tag: K,
			info: DomElementInfo = {},
		): HTMLElementTagNameMap[K] {
			const el = document.createElement(tag)
			ObsidianDomGlobals.applyAttributes(el, { ...info.attr, type: info.type ?? null })
			return this.appendChild(el)
		}
	}

	private static applyAttributes(el: HTMLElement, attr: DomElementInfo['attr'] = {}): void {
		Object.entries(attr)
			.filter(([, value]) => value !== null)
			.forEach(([name, value]) => el.setAttribute(name, String(value)))
	}
}

ObsidianDomGlobals.installActiveDocument()
ObsidianDomGlobals.installCreateEl()
