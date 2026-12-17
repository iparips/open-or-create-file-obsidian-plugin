import type { OpenOrCreateCommandConfig, ValidationError } from '../../../types'
import { validateField, VALIDATIONS, type ValidationRule } from './validateField'
import { isCommandSettings, isImportedSettings } from './typeGuards'
import { SettingsValidationOutcome } from './SettingsValidationOutcome'

type ValidatedField =
	'commandName' | 'templateFilePath' | 'destinationFolderPattern' | 'fileNamePattern' | 'timeShift'

interface FieldRules {
	field: ValidatedField
	fieldDisplayName: string
	rules: ValidationRule[]
}

export interface FieldValidation extends FieldRules {
	value: string | undefined
}

const FIELD_RULES: FieldRules[] = [
	{ field: 'commandName', fieldDisplayName: 'Command name', rules: [VALIDATIONS.required] },
	{ field: 'templateFilePath', fieldDisplayName: 'Template file', rules: [VALIDATIONS.endsWithMd] },
	{
		field: 'destinationFolderPattern',
		fieldDisplayName: 'Destination folder',
		rules: [VALIDATIONS.required],
	},
	{
		field: 'fileNamePattern',
		fieldDisplayName: 'File name',
		rules: [VALIDATIONS.requiredAndEndsWithMd],
	},
	{ field: 'timeShift', fieldDisplayName: 'Time shift', rules: [VALIDATIONS.timeShift] },
]

const buildFieldValidations = (command: OpenOrCreateCommandConfig): FieldValidation[] =>
	FIELD_RULES.map((fieldRules) => ({ ...fieldRules, value: command[fieldRules.field] }))

const validateCommandFields = (
	command: OpenOrCreateCommandConfig,
	index: number,
): ValidationError[] => {
	const fieldValidations = buildFieldValidations(command)

	const errors: ValidationError[] = []
	fieldValidations.forEach(({ field, fieldDisplayName, value, rules }) => {
		const fieldError = validateField(rules, value)
		if (fieldError) {
			errors.push({
				field,
				fieldDisplayName,
				message: fieldError,
				commandIndex: index,
			})
		}
	})

	return errors
}

const validateCommand = (command: unknown, index: number): ValidationError[] => {
	if (!isCommandSettings(command)) {
		return [
			{
				field: 'command',
				fieldDisplayName: 'Command',
				message: 'Invalid object or field types',
				commandIndex: index,
			},
		]
	}

	return validateCommandFields(command, index)
}

export const validateSettings = (data: unknown): SettingsValidationOutcome => {
	if (!isImportedSettings(data)) {
		return new SettingsValidationOutcome(
			[{ field: 'root', fieldDisplayName: 'Settings', message: 'Invalid data format' }],
			{ openOrCreateCommandConfigs: [] },
		)
	}
	const errors = data.openOrCreateCommandConfigs.flatMap((command, index) =>
		validateCommand(command, index),
	)
	return new SettingsValidationOutcome(errors, data)
}
