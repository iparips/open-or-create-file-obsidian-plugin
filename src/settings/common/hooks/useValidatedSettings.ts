import { useEffect, useState } from 'preact/hooks'
import type { Events } from 'obsidian'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'
import { SettingsValidationOutcome } from '../validation/SettingsValidationOutcome'
import { validateSettings } from '../validation/validateSettings'
import { useSettingsReloaded } from './useSettingsReloaded'

interface ValidatedSettings {
	settings: CreateOrOpenFilePluginSettings
	setSettingsFn: (newSettings: CreateOrOpenFilePluginSettings) => void
	validationOutcome: SettingsValidationOutcome
}

export function useValidatedSettings(
	initialSettings: CreateOrOpenFilePluginSettings,
	settingsEvents: Events,
): ValidatedSettings {
	const [settings, setSettings] = useState<CreateOrOpenFilePluginSettings>(initialSettings)
	const [validationOutcome, setValidationOutcome] = useState<SettingsValidationOutcome>(() =>
		validateSettings(initialSettings.toJSON()),
	)

	// Handle external settings changes (e.g., from Obsidian Sync)
	useSettingsReloaded(settingsEvents, (newSettings: CreateOrOpenFilePluginSettings) => {
		setSettings(newSettings)
		setValidationOutcome(validateSettings(newSettings.toJSON()))
	})

	// Re-validate when settings change
	useEffect(() => {
		setValidationOutcome(validateSettings(settings.toJSON()))
	}, [settings])

	return { settings, setSettingsFn: setSettings, validationOutcome }
}
