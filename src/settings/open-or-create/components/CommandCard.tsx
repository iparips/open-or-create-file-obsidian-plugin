import { useState } from 'preact/hooks'
import type { FunctionComponent } from 'preact'
import type { OpenOrCreateCommandConfig, ValidationError } from '../../../types'
import { SettingInput } from '../../common/components/SettingInput'
import { SettingToggle } from '../../common/components/SettingToggle'
import { validateField, type ValidationRule } from '../../common/validation/validateField'
import { PATTERN_FIELDS, TIME_SHIFT_FIELD, type CommandTextFieldSpec } from './commandTextFields'

interface ValidationErrors {
	commandName?: string
	templateFilePath?: string
	destinationFolderPattern?: string
	fileNamePattern?: string
	timeShift?: string
}

interface CommandCardProps {
	command: OpenOrCreateCommandConfig
	index: number
	onUpdate: (index: number, field: keyof OpenOrCreateCommandConfig, value: string | boolean) => void
	onDelete: (index: number) => void
	validationErrors?: ValidationError[]
}

export const CommandCard: FunctionComponent<CommandCardProps> = ({
	command,
	index,
	onUpdate,
	onDelete,
	validationErrors: propValidationErrors = [],
}) => {
	const [localValidationErrors, setLocalValidationErrors] = useState<ValidationErrors>({})

	// Local errors take precedence over prop errors
	const displayErrors = mergeDisplayErrors(propValidationErrors, localValidationErrors)

	const validate = (
		field: keyof OpenOrCreateCommandConfig,
		value: string,
		rules: ValidationRule[],
	) => {
		const errorMessage = validateField(rules, value)
		setLocalValidationErrors((prev: ValidationErrors) => ({ ...prev, [field]: errorMessage }))
	}

	const renderTextField = ({
		field,
		name,
		description,
		placeholder,
		rules,
	}: CommandTextFieldSpec) => (
		<SettingInput
			key={field}
			name={name}
			description={description}
			placeholder={placeholder}
			value={command[field]}
			onChange={(value) => onUpdate(index, field, value)}
			onBlur={(value) => validate(field, value, rules)}
			error={displayErrors[field]}
		/>
	)

	return (
		<div className="command-container" data-plugin="open-or-create-file">
			<div className="settings-grid">
				{PATTERN_FIELDS.map(renderTextField)}

				<SettingToggle
					name="Use previous note as template"
					description="When enabled, automatically search for previous period's notes and use as template. Takes precedence over template file."
					value={command.usePreviousNoteAsTemplate ?? false}
					onChange={(value) => onUpdate(index, 'usePreviousNoteAsTemplate', value)}
				/>

				{renderTextField(TIME_SHIFT_FIELD)}
			</div>

			<div className="command-footer">
				<button className="mod-warning" onClick={() => onDelete(index)}>
					Delete
				</button>
			</div>
		</div>
	)
}

// Merge prop validation errors with local validation errors for display
const mergeDisplayErrors = (
	propValidationErrors: ValidationError[],
	localValidationErrors: ValidationErrors,
): ValidationErrors => {
	const propErrors: ValidationErrors = {}
	propValidationErrors.forEach((error) => {
		// Only add errors for fields that can have string validation errors
		if (error.field in localValidationErrors) {
			propErrors[error.field as keyof ValidationErrors] = error.message
		}
	})

	return { ...propErrors, ...localValidationErrors }
}
