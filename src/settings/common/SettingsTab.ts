import { App, Notice, PluginSettingTab } from 'obsidian'
import { h, render } from 'preact'

import type CreateOrOpenFilePlugin from '../../main'
import { SettingsLayout } from './components/SettingsLayout'
import { validateSettings } from './validation/validateSettings'
import { CreateOrOpenFilePluginSettings } from '../models/CreateOrOpenFilePluginSettings'

export class SettingsTab extends PluginSettingTab {
	saveSettingsAndRegisterCommandsFn: (newSettings: CreateOrOpenFilePluginSettings) => Promise<void>

	constructor(
		app: App,
		plugin: CreateOrOpenFilePlugin,
		saveSettingsAndRegisterCommandsFn: (
			newSettings: CreateOrOpenFilePluginSettings,
		) => Promise<void>,
	) {
		super(app, plugin)
		this.saveSettingsAndRegisterCommandsFn = saveSettingsAndRegisterCommandsFn
	}

	display(): void {
		const { containerEl } = this
		containerEl.empty()

		// Get initial settings from plugin
		const plugin = this.plugin as CreateOrOpenFilePlugin
		const currentSettings = plugin.settings

		render(
			h(SettingsLayout, {
				settings: currentSettings,
				saveSettingsAndRegisterCommandsFn: this.saveSettingsAndRegisterCommandsFn,
				settingsEvents: plugin.settingsEvents,
			}),
			containerEl,
		)
	}

	hide(): void {
		const validationOutcome = validateSettings(
			(this.plugin as CreateOrOpenFilePlugin).settings.toJSON(),
		)
		if (!validationOutcome.isValid) {
			new Notice(`Please fill out the required settings for the new command to work`, 10000)
		}
		// Unmount the Preact tree when settings tab is hidden
		render(null, this.containerEl)
	}
}
