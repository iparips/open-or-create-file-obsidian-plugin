import type { FunctionComponent } from 'preact'
import type { Events } from 'obsidian'

import { useSettings } from '../hooks/useSettings'
import { ActionsHeader } from './ActionsHeader'
import { ValidationSummary } from './ValidationSummary'
import { OpenOrCreateSettings } from '../../open-or-create/components/OpenOrCreateSettings'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'

interface SettingsComponentProps {
	settings: CreateOrOpenFilePluginSettings
	saveSettingsAndRegisterCommandsFn: (newSettings: CreateOrOpenFilePluginSettings) => Promise<void>
	settingsEvents: Events
}

export const SettingsLayout: FunctionComponent<SettingsComponentProps> = ({
	settings: initialSettings,
	saveSettingsAndRegisterCommandsFn,
	settingsEvents,
}) => {
	const { settings, updateSettingsAndTriggerValidationFn, validationOutcome } = useSettings({
		initialSettings,
		saveSettingsAndRegisterCommandsFn,
		settingsEvents,
	})

	return (
		<div className="plugin-settings" data-plugin="open-or-create-file">
			<ActionsHeader
				settings={settings}
				updateSettingsAndTriggerValidationFn={updateSettingsAndTriggerValidationFn}
			/>
			<ValidationSummary validationOutcome={validationOutcome} />
			<OpenOrCreateSettings
				settings={settings}
				updateSettingsAndTriggerValidationFn={updateSettingsAndTriggerValidationFn}
				validationOutcome={validationOutcome}
			/>
		</div>
	)
}
