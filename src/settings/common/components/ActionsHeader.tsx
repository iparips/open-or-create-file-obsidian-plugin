import type { FunctionComponent } from 'preact'
import { Platform } from 'obsidian'
import { saveAs } from 'file-saver'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'
import type { CreateOrOpenFilePluginSettingsJSON } from '../../../types'
import { parseSettings } from '../parseSettings'

interface ActionsHeaderProps {
	settings: CreateOrOpenFilePluginSettings
	updateSettingsAndTriggerValidationFn: (settings: CreateOrOpenFilePluginSettings) => Promise<void>
}

export const ActionsHeader: FunctionComponent<ActionsHeaderProps> = ({
	settings,
	updateSettingsAndTriggerValidationFn,
}) => {
	const exportSettings = (): void => {
		const dataStr: string = JSON.stringify(settings.toJSON(), null, 2)
		const blob: Blob = new Blob([dataStr], { type: 'application/json' })
		saveAs(blob, 'open-or-create-file-settings.json')
	}

	const importSettings = (): void => {
		openJsonFileDialog(async (file: File) => {
			const settings = await parseSettings(async () => {
				return JSON.parse(await file.text()) as CreateOrOpenFilePluginSettingsJSON
			})

			// Only update if validation passed (parseSettings returns DEFAULT on failure)
			if (!isDefault(settings)) {
				await updateSettingsAndTriggerValidationFn(settings)
			}
		})
	}

	return (
		<div className="button-container" data-plugin="open-or-create-file">
			<button onClick={importSettings}>Import settings</button>
			{/* Mobile webviews ignore file-saver's download link, so export would do nothing */}
			{!Platform.isMobile && <button onClick={exportSettings}>Export settings</button>}
		</div>
	)
}

// DEFAULT is a getter that builds a new instance, so compare by value, not reference
const isDefault = (settings: CreateOrOpenFilePluginSettings): boolean =>
	JSON.stringify(settings.toJSON()) ===
	JSON.stringify(CreateOrOpenFilePluginSettings.DEFAULT.toJSON())

const openJsonFileDialog = (onFileSelected: (file: File) => Promise<void>): void => {
	const input = activeDocument.body.createEl('input', {
		type: 'file',
		attr: { accept: '.json', hidden: true },
	})
	input.addEventListener('change', () => {
		input.remove()
		const file = input.files?.[0]
		if (file) void onFileSelected(file)
	})
	input.addEventListener('cancel', () => input.remove())
	input.click()
}
