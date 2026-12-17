import type { ValidationError, CreateOrOpenFilePluginSettingsJSON } from '../../../types'
import { ValidationErrors } from './ValidationErrors'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'

export class SettingsValidationOutcome {
	public readonly isValid: boolean
	public readonly errors: ValidationError[]
	public readonly settings: CreateOrOpenFilePluginSettings

	constructor(errors: ValidationError[], settingsData: CreateOrOpenFilePluginSettingsJSON) {
		this.errors = errors
		this.settings = CreateOrOpenFilePluginSettings.fromJSON(settingsData)
		this.isValid = errors.length === 0
	}

	fold<T>(
		successFn: (validSettings: CreateOrOpenFilePluginSettings) => T,
		failFn: (errors: ValidationErrors) => T,
	): T {
		if (this.isValid) {
			return successFn(this.settings)
		} else {
			const validationErrors = new ValidationErrors(this.errors)
			return failFn(validationErrors)
		}
	}

	getErrorsForCommand(commandIndex: number): ValidationError[] {
		return this.errors.filter((error) => error.commandIndex === commandIndex)
	}
}
