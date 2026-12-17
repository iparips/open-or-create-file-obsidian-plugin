import { cleanup, render, screen } from '@testing-library/preact'
import { afterEach, describe, expect, it } from 'vitest'
import { ValidationSummary } from '../ValidationSummary'
import { SettingsValidationOutcome } from '../../validation/SettingsValidationOutcome'

describe('ValidationSummary', () => {
	afterEach(() => {
		cleanup()
	})

	it('renders nothing when the settings are valid', () => {
		const validationOutcome = new SettingsValidationOutcome([], { openOrCreateCommandConfigs: [] })

		const { container } = render(<ValidationSummary validationOutcome={validationOutcome} />)

		expect(container.innerHTML).toBe('')
	})

	it('lists each error when the settings are invalid', () => {
		const validationOutcome = new SettingsValidationOutcome(
			[
				{
					field: 'commandName',
					fieldDisplayName: 'Command name',
					message: 'Required',
					commandIndex: 0,
				},
				{ field: 'root', fieldDisplayName: 'Settings', message: 'Invalid data format' },
			],
			{ openOrCreateCommandConfigs: [] },
		)

		render(<ValidationSummary validationOutcome={validationOutcome} />)

		expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
			'Command 1 - Command name: Required',
			'Settings: Invalid data format',
		])
	})
})
