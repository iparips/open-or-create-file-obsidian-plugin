import type { FunctionComponent } from 'preact'
import type { OpenOrCreateCommandConfig } from '../../../types'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'
import { CommandCard } from './CommandCard'
import type { SettingsValidationOutcome } from '../../common/validation/SettingsValidationOutcome'

interface OpenOrCreateSettingsProps {
	settings: CreateOrOpenFilePluginSettings
	updateSettingsAndTriggerValidationFn: (
		newSettings: CreateOrOpenFilePluginSettings,
	) => Promise<void>
	validationOutcome: SettingsValidationOutcome
}

export const OpenOrCreateSettings: FunctionComponent<OpenOrCreateSettingsProps> = ({
	settings,
	updateSettingsAndTriggerValidationFn,
	validationOutcome,
}) => {
	const updateCommand = async (
		index: number,
		commandKey: keyof OpenOrCreateCommandConfig,
		newValue: string | boolean,
	) => {
		const newSettings = CreateOrOpenFilePluginSettings.fromJSON(settings.toJSON())
		newSettings.updateOpenOrCreateCommand(index, commandKey, newValue)
		await updateSettingsAndTriggerValidationFn(newSettings)
	}

	const deleteCommand = async (index: number) => {
		const newSettings = CreateOrOpenFilePluginSettings.fromJSON(settings.toJSON())
		newSettings.deleteOpenOrCreateCommand(index)
		await updateSettingsAndTriggerValidationFn(newSettings)
	}

	const addCommand = async () => {
		const newSettings = CreateOrOpenFilePluginSettings.fromJSON(settings.toJSON())
		newSettings.addOpenOrCreateCommand()
		await updateSettingsAndTriggerValidationFn(newSettings)
	}

	return (
		<div className="open-or-create-settings">
			<div className="button-container" data-plugin="open-or-create-file">
				<button onClick={() => void addCommand()}>Add command</button>
			</div>
			{settings.getOpenOrCreateCommandConfigs().map((command: OpenOrCreateCommandConfig, index) => (
				<CommandCard
					key={index}
					command={command}
					index={index}
					onUpdate={(i, k, v) => void updateCommand(i, k, v)}
					onDelete={(i) => void deleteCommand(i)}
					validationErrors={validationOutcome.getErrorsForCommand(index)}
				/>
			))}
		</div>
	)
}
