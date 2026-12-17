import { describe, expect, it } from 'vitest'
import { SettingsValidationOutcome } from '../SettingsValidationOutcome'

describe('SettingsValidationOutcome.getErrorsForCommand', () => {
	it('returns only the errors for the given command', () => {
		const validationOutcome = new SettingsValidationOutcome(
			[
				{ field: 'commandName', fieldDisplayName: 'Command name', message: 'A', commandIndex: 0 },
				{ field: 'fileNamePattern', fieldDisplayName: 'File name', message: 'B', commandIndex: 1 },
			],
			{ openOrCreateCommandConfigs: [] },
		)

		const errors = validationOutcome.getErrorsForCommand(1)

		expect(errors).toEqual([
			{ field: 'fileNamePattern', fieldDisplayName: 'File name', message: 'B', commandIndex: 1 },
		])
	})
})
