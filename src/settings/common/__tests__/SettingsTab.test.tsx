import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Notice, type App, type Events } from 'obsidian'
import { SettingsTab } from '../SettingsTab'
import type CreateOrOpenFilePlugin from '../../../main'
import type { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'
import { aCommand } from '../../../testUtils/CommandConfigBuilder'
import { aSettings } from '../../../testUtils/SettingsBuilder'

const layoutProps = vi.hoisted(() => [] as unknown[])

vi.mock('obsidian', () => ({
	Notice: vi.fn(),
	PluginSettingTab: class {
		containerEl = Object.assign(document.createElement('div'), {
			empty(this: HTMLElement) {
				this.replaceChildren()
			},
		})
		constructor(
			public app: unknown,
			public plugin: unknown,
		) {}
	},
}))

vi.mock('../components/SettingsLayout', () => ({
	SettingsLayout: (props: unknown) => {
		layoutProps.push(props)
		return <div>Settings layout</div>
	},
}))

describe('SettingsTab', () => {
	const saveSettingsAndRegisterCommandsFn = vi.fn()
	const settingsEvents = {} as Events

	beforeEach(() => {
		vi.clearAllMocks()
		layoutProps.length = 0
	})

	const buildTab = (settings: CreateOrOpenFilePluginSettings) => {
		const plugin = { settings, settingsEvents } as unknown as CreateOrOpenFilePlugin
		return new SettingsTab({} as App, plugin, saveSettingsAndRegisterCommandsFn)
	}

	it('renders the settings layout with the plugin settings when displayed', () => {
		const settings = aSettings().withCommand(aCommand().build()).build()
		const tab = buildTab(settings)

		tab.display()

		expect(layoutProps).toEqual([{ settings, saveSettingsAndRegisterCommandsFn, settingsEvents }])
		expect(tab.containerEl.textContent).toBe('Settings layout')
	})

	it('unmounts the settings layout when hidden', () => {
		const tab = buildTab(aSettings().withCommand(aCommand().build()).build())
		tab.display()

		tab.hide()

		expect(tab.containerEl.textContent).toBe('')
	})

	it('shows a notice when hidden with invalid settings', () => {
		const tab = buildTab(aSettings().withCommand(aCommand().withCommandName('').build()).build())

		tab.hide()

		expect(Notice).toHaveBeenCalledWith(
			'Please fill out the required settings for the new command to work',
			10000,
		)
	})

	it('shows no notice when hidden with valid settings', () => {
		const tab = buildTab(aSettings().withCommand(aCommand().build()).build())

		tab.hide()

		expect(Notice).not.toHaveBeenCalled()
	})
})
