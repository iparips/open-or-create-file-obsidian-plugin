import type { Events } from 'obsidian'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'
import { SettingsValidationOutcome } from '../validation/SettingsValidationOutcome'
import { useValidatedSettings } from './useValidatedSettings'

interface UseSettingsProps {
	initialSettings: CreateOrOpenFilePluginSettings
	saveSettingsAndRegisterCommandsFn: (newSettings: CreateOrOpenFilePluginSettings) => Promise<void>
	settingsEvents: Events
}

interface EditableSettings {
	settings: CreateOrOpenFilePluginSettings
	updateSettingsAndTriggerValidationFn: (
		newSettings: CreateOrOpenFilePluginSettings,
	) => Promise<void>
	validationOutcome: SettingsValidationOutcome
}

export function useSettings({
	initialSettings,
	saveSettingsAndRegisterCommandsFn,
	settingsEvents,
}: UseSettingsProps): EditableSettings {
	const { settings, setSettingsFn, validationOutcome } = useValidatedSettings(
		initialSettings,
		settingsEvents,
	)

	const updateSettings = async (newSettings: CreateOrOpenFilePluginSettings) => {
		setSettingsFn(newSettings)
		await saveSettingsAndRegisterCommandsFn(newSettings)
	}

	return {
		settings,
		updateSettingsAndTriggerValidationFn: updateSettings,
		validationOutcome,
	}
}
