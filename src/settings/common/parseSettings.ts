import { Notice } from 'obsidian'
import type { OpenOrCreateCommandConfig, CreateOrOpenFilePluginSettingsJSON } from '../../types'
import { CreateOrOpenFilePluginSettings } from '../models/CreateOrOpenFilePluginSettings'
import { ValidationErrors } from './validation/ValidationErrors'
import { validateSettings } from './validation/validateSettings'

const DEFAULT_COMMAND_CONFIG: Partial<OpenOrCreateCommandConfig> = {
	templateFilePath: '',
	timeShift: '',
	usePreviousNoteAsTemplate: false,
}

type LegacySettingsJSON = CreateOrOpenFilePluginSettingsJSON & {
	commandConfigs?: OpenOrCreateCommandConfig[]
}

function migrateAndApplyDefaults(data: unknown): CreateOrOpenFilePluginSettingsJSON {
	let settingsJSON = (data ||
		CreateOrOpenFilePluginSettings.DEFAULT.toJSON()) as CreateOrOpenFilePluginSettingsJSON

	// Backwards compatibility: prefer commandConfigs if present (old plugin might have updated it)
	// This handles the case where:
	// 1. New plugin writes both fields
	// 2. Old plugin reads commandConfigs, edits, writes only commandConfigs
	// 3. New plugin needs to use the updated commandConfigs, not stale openOrCreateCommandConfigs
	const legacy = settingsJSON as LegacySettingsJSON
	if (legacy.commandConfigs) {
		const { commandConfigs, ...rest } = legacy
		settingsJSON = { ...rest, openOrCreateCommandConfigs: commandConfigs }
	}

	// Ensure all commands have the new optional fields (for backward compatibility)
	settingsJSON.openOrCreateCommandConfigs = settingsJSON.openOrCreateCommandConfigs.map((config) =>
		Object.assign({}, DEFAULT_COMMAND_CONFIG, config),
	)

	return settingsJSON
}

function buildSettingsFromValidCommands(
	errors: ValidationErrors,
	settingsJSON: CreateOrOpenFilePluginSettingsJSON,
): CreateOrOpenFilePluginSettings | null {
	const hasRootError = errors.getAll().some((e) => e.commandIndex === undefined)
	if (hasRootError) return null

	const invalidIndices = new Set(errors.getAll().map((e) => e.commandIndex as number))
	const validCommands = settingsJSON.openOrCreateCommandConfigs.filter(
		(_, i) => !invalidIndices.has(i),
	)

	if (validCommands.length === 0) return null

	return CreateOrOpenFilePluginSettings.fromJSON({
		...settingsJSON,
		openOrCreateCommandConfigs: validCommands,
	})
}

export async function parseSettings(
	loadDataFn: () => Promise<CreateOrOpenFilePluginSettingsJSON>,
): Promise<CreateOrOpenFilePluginSettings> {
	try {
		const data = await loadDataFn()
		const settingsJSON = migrateAndApplyDefaults(data)
		const validationOutcome = validateSettings(settingsJSON)

		return validationOutcome.fold(
			(validSettings) => validSettings,
			(errors) => recoverFromInvalidSettings(errors, settingsJSON),
		)
	} catch (error) {
		console.error('[Settings] Error loading settings:', error)
		new Notice('Failed to load settings. Using defaults.')
		return CreateOrOpenFilePluginSettings.DEFAULT
	}
}

function recoverFromInvalidSettings(
	errors: ValidationErrors,
	settingsJSON: CreateOrOpenFilePluginSettingsJSON,
): CreateOrOpenFilePluginSettings {
	const partial = buildSettingsFromValidCommands(errors, settingsJSON)
	if (partial !== null) {
		const originalCount = settingsJSON.openOrCreateCommandConfigs.length
		const removedCount = originalCount - partial.getOpenOrCreateCommandConfigs().length
		new Notice(`${removedCount} invalid command(s) removed. Valid commands loaded.`)
		return partial
	}
	console.error('[Settings] Invalid settings:', errors.getErrorSummary())
	new Notice('Settings file is invalid. Using defaults.')
	return CreateOrOpenFilePluginSettings.DEFAULT
}
