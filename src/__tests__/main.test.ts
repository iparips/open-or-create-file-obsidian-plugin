import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Notice, type App, type PluginManifest } from 'obsidian'
import CreateOrOpenFilePlugin from '../main'
import { parseSettings, SettingsTab } from '../settings'
import { createOrOpenFileCommandCallback } from '../command'
import { ObsidianAdapter } from '../notes'
import { aCommand } from '../testUtils/CommandConfigBuilder'
import { aSettings } from '../testUtils/SettingsBuilder'

vi.mock('obsidian', () => ({
	Notice: vi.fn(),
	Events: vi.fn(function () {
		return { trigger: vi.fn() }
	}),
	debounce: (reloadFn: () => void) => reloadFn,
	Plugin: vi.fn(function (this: object, app: unknown, manifest: unknown) {
		Object.assign(this, {
			app,
			manifest,
			addCommand: vi.fn(),
			addSettingTab: vi.fn(),
			loadData: vi.fn(),
			saveData: vi.fn(),
		})
	}),
}))

vi.mock('../settings', () => ({ parseSettings: vi.fn(), SettingsTab: vi.fn() }))
vi.mock('../command', () => ({ createOrOpenFileCommandCallback: vi.fn() }))
vi.mock('../notes', () => ({ ObsidianAdapter: vi.fn() }))

const buildApp = () =>
	({
		commands: {
			listCommands: vi.fn(() => [{ id: 'open-or-create-file:0' }, { id: 'other-plugin:0' }]),
			removeCommand: vi.fn(),
		},
	}) as unknown as App

describe('CreateOrOpenFilePlugin', () => {
	const commandCallback = vi.fn()
	const firstCommand = aCommand().withCommandName('First').build()
	const settings = aSettings().withCommand(firstCommand).build()
	let app: App
	let plugin: CreateOrOpenFilePlugin

	beforeEach(async () => {
		vi.clearAllMocks()
		vi.mocked(parseSettings).mockResolvedValue(settings)
		vi.mocked(createOrOpenFileCommandCallback).mockReturnValue(commandCallback)
		app = buildApp()
		plugin = new CreateOrOpenFilePlugin(app, { id: 'open-or-create-file' } as PluginManifest)
		await plugin.onload()
	})

	const getPassedSaveFn = () => vi.mocked(SettingsTab).mock.calls[0][2]

	describe('onload', () => {
		it('loads the settings from the plugin data', async () => {
			await vi.mocked(parseSettings).mock.calls[0][0]()

			expect(plugin.loadData).toHaveBeenCalled()
			expect(plugin.settings).toBe(settings)
		})

		it('registers a command per configuration', () => {
			expect(ObsidianAdapter).toHaveBeenCalledWith(app)
			expect(createOrOpenFileCommandCallback).toHaveBeenCalledWith(
				vi.mocked(ObsidianAdapter).mock.instances[0],
				firstCommand,
			)
			expect(plugin.addCommand).toHaveBeenCalledWith({
				id: '0',
				name: 'First',
				callback: commandCallback,
			})
		})

		it('removes no commands on the first registration', () => {
			expect(app.commands.removeCommand).not.toHaveBeenCalled()
		})

		it('adds a settings tab that saves through the plugin', () => {
			expect(SettingsTab).toHaveBeenCalledWith(app, plugin, expect.any(Function))
			expect(plugin.addSettingTab).toHaveBeenCalledWith(vi.mocked(SettingsTab).mock.instances[0])
		})
	})

	describe('when the settings tab saves', () => {
		const savedSettings = aSettings()
			.withCommand(aCommand().withCommandName('Saved').build())
			.build()

		beforeEach(async () => {
			vi.mocked(plugin.addCommand).mockClear()
			await getPassedSaveFn()(savedSettings)
		})

		it('saves the settings to the plugin data', () => {
			expect(plugin.settings).toBe(savedSettings)
			expect(plugin.saveData).toHaveBeenCalledWith(savedSettings.toJSON())
		})

		it("replaces the plugin's own commands", () => {
			expect(app.commands.removeCommand).toHaveBeenCalledTimes(1)
			expect(app.commands.removeCommand).toHaveBeenCalledWith('open-or-create-file:0')
			expect(plugin.addCommand).toHaveBeenCalledWith({
				id: '0',
				name: 'Saved',
				callback: commandCallback,
			})
		})
	})

	it("removes the plugin's own commands on unload", () => {
		plugin.onunload()

		expect(app.commands.removeCommand).toHaveBeenCalledTimes(1)
		expect(app.commands.removeCommand).toHaveBeenCalledWith('open-or-create-file:0')
	})

	describe('when the settings change outside the plugin', () => {
		const reloadedSettings = aSettings().withCommand(aCommand().build()).build()

		beforeEach(async () => {
			vi.mocked(parseSettings).mockResolvedValue(reloadedSettings)
			await plugin.onExternalSettingsChange()
			await vi.waitFor(() => expect(Notice).toHaveBeenCalled())
		})

		it('reloads the settings from the plugin data', async () => {
			vi.mocked(plugin.loadData).mockClear()

			await vi.mocked(parseSettings).mock.calls[1][0]()

			expect(plugin.loadData).toHaveBeenCalled()
			expect(plugin.settings).toBe(reloadedSettings)
		})

		it('tells the settings tab the settings were reloaded', () => {
			expect(plugin.settingsEvents.trigger).toHaveBeenCalledWith(
				'settings-reloaded',
				reloadedSettings,
			)
		})

		it('shows a notice', () => {
			expect(Notice).toHaveBeenCalledWith('Settings updated from external.')
		})
	})
})
