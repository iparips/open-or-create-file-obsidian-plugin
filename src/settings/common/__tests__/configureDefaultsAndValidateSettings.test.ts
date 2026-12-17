import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest'
import { parseSettings } from '../parseSettings'
import { DEFAULT_SETTINGS_JSON } from '../constants'
import { validateSettings } from '../validation/validateSettings'
import { SettingsValidationOutcome } from '../validation/SettingsValidationOutcome'
import { Notice } from 'obsidian'
import type { CreateOrOpenFilePluginSettingsJSON, ValidationError } from '../../../types'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'
import { aCommand } from '../../../testUtils/CommandConfigBuilder'

vi.mock('obsidian', () => ({
	Notice: vi.fn(),
}))

vi.mock('../validation/validateSettings', () => ({
	validateSettings: vi.fn(),
}))

const givenValidationOutcome = (
	errors: ValidationError[],
	settingsJSON: CreateOrOpenFilePluginSettingsJSON,
) =>
	vi.mocked(validateSettings).mockReturnValue(new SettingsValidationOutcome(errors, settingsJSON))

const commandNameError = (commandIndex: number, message: string): ValidationError => ({
	field: 'commandName',
	fieldDisplayName: 'Command name',
	message,
	commandIndex,
})

describe('configureDefaultsAndValidateSettings', () => {
	let consoleErrorSpy: MockInstance<typeof console.error>

	beforeEach(() => {
		vi.clearAllMocks()
		consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
	})

	afterEach(() => {
		consoleErrorSpy.mockRestore()
	})

	describe('when read is successful', () => {
		it('returns settings when settings are valid', async () => {
			// Arrange
			const validSettingsJSON: CreateOrOpenFilePluginSettingsJSON = {
				openOrCreateCommandConfigs: [aCommand().build()],
			}
			const loadData = vi.fn().mockResolvedValue(validSettingsJSON)
			givenValidationOutcome([], validSettingsJSON)

			// Act
			const result = await parseSettings(loadData)

			// Assert - verify openOrCreateCommandConfigs matches (commandConfigs is for backward compatibility)
			expect(result.toJSON().openOrCreateCommandConfigs).toEqual(
				validSettingsJSON.openOrCreateCommandConfigs,
			)
		})

		it('defaults usePreviousNoteAsTemplate to false when it is missing', async () => {
			// Arrange
			const settingsWithoutField = {
				openOrCreateCommandConfigs: [
					{
						commandName: 'Test Command',
						templateFilePath: 'template.md',
						destinationFolderPattern: 'folder',
						fileNamePattern: 'file.md',
						timeShift: '',
					},
				],
			}
			const loadData = vi.fn().mockResolvedValue(settingsWithoutField)
			givenValidationOutcome([], {
				openOrCreateCommandConfigs: [aCommand().withUsePreviousNoteAsTemplate(false).build()],
			})

			// Act
			const result = await parseSettings(loadData)

			// Assert
			expect(result.getOpenOrCreateCommandConfigs()[0].usePreviousNoteAsTemplate).toBe(false)
		})

		it('uses default settings when loaded settings are undefined', async () => {
			// Arrange
			const loadData = vi.fn().mockResolvedValue(undefined)
			givenValidationOutcome([], DEFAULT_SETTINGS_JSON)

			// Act
			const result = await parseSettings(loadData)

			// Assert - verify openOrCreateCommandConfigs matches (commandConfigs is for backward compatibility)
			expect(result.toJSON().openOrCreateCommandConfigs).toEqual(
				DEFAULT_SETTINGS_JSON.openOrCreateCommandConfigs,
			)
		})

		it('returns default settings and logs an error when settings are invalid', async () => {
			// Arrange
			const invalidSettingsJSON: CreateOrOpenFilePluginSettingsJSON = {
				openOrCreateCommandConfigs: [aCommand().withCommandName('').build()],
			}
			const loadData = vi.fn().mockResolvedValue(invalidSettingsJSON)
			givenValidationOutcome([commandNameError(0, 'Required')], invalidSettingsJSON)

			// Act
			const result = await parseSettings(loadData)

			// Assert - verify openOrCreateCommandConfigs matches (commandConfigs is for backward compatibility)
			expect(result.toJSON().openOrCreateCommandConfigs).toEqual(
				DEFAULT_SETTINGS_JSON.openOrCreateCommandConfigs,
			)
			expect(consoleErrorSpy).toHaveBeenCalledWith('[Settings] Invalid settings:', [
				'Command 1 - Command name: Required',
			])
			expect(Notice).toHaveBeenCalledWith('Settings file is invalid. Using defaults.')
		})

		describe('when some commands are invalid', () => {
			let parsedSettings: CreateOrOpenFilePluginSettings

			beforeEach(async () => {
				const settingsJSON: CreateOrOpenFilePluginSettingsJSON = {
					openOrCreateCommandConfigs: [
						{
							commandName: 'Valid Command',
							templateFilePath: '',
							destinationFolderPattern: 'folder',
							fileNamePattern: 'file.md',
							timeShift: '',
							usePreviousNoteAsTemplate: false,
						},
						aCommand().withCommandName('').build(),
					],
				}
				const loadData = vi.fn().mockResolvedValue(settingsJSON)
				givenValidationOutcome([commandNameError(1, 'This field is mandatory')], settingsJSON)
				parsedSettings = await parseSettings(loadData)
			})

			it('does return only valid commands', () => {
				expect(parsedSettings.getOpenOrCreateCommandConfigs()).toEqual([
					{
						commandName: 'Valid Command',
						templateFilePath: '',
						destinationFolderPattern: 'folder',
						fileNamePattern: 'file.md',
						timeShift: '',
						usePreviousNoteAsTemplate: false,
					},
				])
			})

			it('does show targeted notice', () => {
				expect(Notice).toHaveBeenCalledWith('1 invalid command(s) removed. Valid commands loaded.')
			})
		})

		describe('when settings have a root structural error', () => {
			it('does return default settings and show "Using defaults" notice', async () => {
				// Arrange
				const loadData = vi.fn().mockResolvedValue({
					openOrCreateCommandConfigs: [aCommand().build()],
				})
				const rootError = [
					{ field: 'root', fieldDisplayName: 'Settings', message: 'Invalid data format' },
				]
				givenValidationOutcome(rootError, { openOrCreateCommandConfigs: [] })

				// Act
				const result = await parseSettings(loadData)

				// Assert
				expect(result.toJSON().openOrCreateCommandConfigs).toEqual(
					DEFAULT_SETTINGS_JSON.openOrCreateCommandConfigs,
				)
				expect(Notice).toHaveBeenCalledWith('Settings file is invalid. Using defaults.')
			})
		})
	})

	describe('when read is unsuccessful', () => {
		it('returns default settings and logs an error', async () => {
			// Arrange
			const error = new Error('Failed to read file')
			const loadData = vi.fn().mockRejectedValue(error)

			// Act
			const result = await parseSettings(loadData)

			// Assert - verify openOrCreateCommandConfigs matches (commandConfigs is for backward compatibility)
			expect(result.toJSON().openOrCreateCommandConfigs).toEqual(
				DEFAULT_SETTINGS_JSON.openOrCreateCommandConfigs,
			)
			expect(consoleErrorSpy).toHaveBeenCalledWith('[Settings] Error loading settings:', error)
			expect(Notice).toHaveBeenCalledWith('Failed to load settings. Using defaults.')
		})
	})
})
