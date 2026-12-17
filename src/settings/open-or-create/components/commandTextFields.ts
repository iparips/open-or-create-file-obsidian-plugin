import { VALIDATIONS, type ValidationRule } from '../../common/validation/validateField'

type CommandTextField =
	'commandName' | 'templateFilePath' | 'destinationFolderPattern' | 'fileNamePattern' | 'timeShift'

export interface CommandTextFieldSpec {
	field: CommandTextField
	name: string
	description: string
	placeholder: string
	rules: ValidationRule[]
}

export const PATTERN_FIELDS: CommandTextFieldSpec[] = [
	{
		field: 'commandName',
		name: 'Command name',
		description: 'The name will appear in Obsidian command palette',
		placeholder: 'Enter command name',
		rules: [VALIDATIONS.required],
	},
	{
		field: 'destinationFolderPattern',
		name: 'Destination folder',
		description: 'Path / pattern for destination folder',
		placeholder: '01 - Journal/Weekly/Week-{week}',
		rules: [VALIDATIONS.required],
	},
	{
		field: 'fileNamePattern',
		name: 'File name',
		description: 'Path / pattern for the file name',
		placeholder: 'shopping-list.md',
		rules: [VALIDATIONS.requiredAndEndsWithMd],
	},
	{
		field: 'templateFilePath',
		name: 'Template file',
		description: 'Optional path to the template file',
		placeholder: '00 - Meta/Templates/shopping-list-template.md',
		rules: [VALIDATIONS.endsWithMd],
	},
]

export const TIME_SHIFT_FIELD: CommandTextFieldSpec = {
	field: 'timeShift',
	name: 'Time shift',
	description: "Optional time shift (e.g., '+1 day', '-1 week', '+2 months')",
	placeholder: '',
	rules: [VALIDATIONS.timeShift],
}
