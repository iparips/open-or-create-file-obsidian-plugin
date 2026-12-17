import type { FunctionComponent } from 'preact'
import type { SettingsValidationOutcome } from '../validation/SettingsValidationOutcome'

interface ErrorSummaryProps {
	validationOutcome: SettingsValidationOutcome
}

export const ValidationSummary: FunctionComponent<ErrorSummaryProps> = ({ validationOutcome }) => {
	if (validationOutcome.isValid) {
		return null
	}

	return validationOutcome.fold(
		() => null,
		(errors) => (
			<div className="error-summary" data-plugin="open-or-create-file">
				<div className="error-summary-title">Please fill out the highlighted fields</div>
				<ul className="error-summary-list">
					{errors.getErrorSummary().map((errorMessage, index) => (
						<li key={index} className="error-summary-item">
							{errorMessage}
						</li>
					))}
				</ul>
			</div>
		),
	)
}
