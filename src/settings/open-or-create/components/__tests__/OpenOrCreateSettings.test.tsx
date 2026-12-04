import { cleanup, render, screen } from '@testing-library/preact'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { OpenOrCreateSettings } from '../OpenOrCreateSettings'
import type { OpenOrCreateCommandConfig } from '../../../../types'
import { CreateOrOpenFilePluginSettings } from '../../../models/CreateOrOpenFilePluginSettings'
import { ValidationResult } from '../../../common/validation/validationResult'
import { aCommand, aSettings } from '../../../../test-support/builders'

// Mock child components to isolate tests
vi.mock('../../../common/components/ValidationSummary', () => ({
	ValidationSummary: () => <div data-testid="validation-summary" />,
}))

vi.mock('../CommandCard', () => ({
	CommandCard: ({
		command,
		index,
		onUpdate,
		onDelete,
	}: {
		command: OpenOrCreateCommandConfig
		index: number
		onUpdate: (index: number, field: keyof OpenOrCreateCommandConfig, value: string) => void
		onDelete: (index: number) => void
	}) => (
		<div data-testid={`command-card-${index}`}>
			<input
				data-testid={`command-name-${index}`}
				value={command.commandName}
				onInput={(e) => onUpdate(index, 'commandName', e.currentTarget.value)}
			/>
			<button data-testid={`delete-${index}`} onClick={() => onDelete(index)}>
				Delete
			</button>
		</div>
	),
}))

describe('OpenOrCreateSettings', () => {
	const mockUpdateSettings = vi.fn<(settings: CreateOrOpenFilePluginSettings) => Promise<void>>()
	let mockSettings: CreateOrOpenFilePluginSettings
	let mockValidationResult: ValidationResult

	beforeEach(() => {
		vi.clearAllMocks()
		mockSettings = aSettings()
			.withCommand(aCommand().withCommandName('Test Command 1').build())
			.build()
		const settingsJSON = mockSettings.toJSON()
		mockValidationResult = new ValidationResult([], settingsJSON)
	})

	afterEach(() => {
		cleanup()
	})

	it('renders command cards for each command', () => {
		render(
			<OpenOrCreateSettings
				settings={mockSettings}
				updateSettingsAndTriggerValidation={mockUpdateSettings}
				validationResult={mockValidationResult}
			/>,
		)

		expect(screen.getByTestId('command-card-0')).toBeDefined()
		expect(screen.getByDisplayValue('Test Command 1')).toBeDefined()
	})

	it('renders add command button', () => {
		render(
			<OpenOrCreateSettings
				settings={mockSettings}
				updateSettingsAndTriggerValidation={mockUpdateSettings}
				validationResult={mockValidationResult}
			/>,
		)

		expect(screen.getByText('Add command')).toBeDefined()
	})

	describe('addCommand', () => {
		it('adds new command with default values at the beginning', async () => {
			const user = userEvent.setup()

			render(
				<OpenOrCreateSettings
					settings={mockSettings}
					updateSettingsAndTriggerValidation={mockUpdateSettings}
					validationResult={mockValidationResult}
				/>,
			)

			await user.click(screen.getByText('Add command'))

			const calls = mockUpdateSettings.mock.calls
			expect(calls.length).toBe(1)
			// Verify openOrCreateCommandConfigs (commandConfigs is for backward compatibility)
			expect(calls[0][0].toJSON().openOrCreateCommandConfigs).toEqual([
				{
					commandName: '',
					templateFilePath: '',
					destinationFolderPattern: '',
					fileNamePattern: '',
					timeShift: '',
					usePreviousNoteAsTemplate: false,
				},
				{
					commandName: 'Test Command 1',
					templateFilePath: 'template.md',
					destinationFolderPattern: 'folder',
					fileNamePattern: 'file.md',
					timeShift: '',
					usePreviousNoteAsTemplate: false,
				},
			])
		})
	})

	describe('updateCommand', () => {
		it('calls updateSettings when command field changes', async () => {
			const user = userEvent.setup()

			render(
				<OpenOrCreateSettings
					settings={mockSettings}
					updateSettingsAndTriggerValidation={mockUpdateSettings}
					validationResult={mockValidationResult}
				/>,
			)

			const input = screen.getByTestId('command-name-0')
			await user.type(input, 'X')

			const calls = mockUpdateSettings.mock.calls
			expect(calls.length).toBe(1)
			// Verify openOrCreateCommandConfigs (commandConfigs is for backward compatibility)
			expect(calls[0][0].toJSON().openOrCreateCommandConfigs).toEqual([
				{
					commandName: 'Test Command 1X',
					templateFilePath: 'template.md',
					destinationFolderPattern: 'folder',
					fileNamePattern: 'file.md',
					timeShift: '',
					usePreviousNoteAsTemplate: false,
				},
			])
		})
	})

	describe('deleteCommand', () => {
		it('removes correct command when multiple exist', async () => {
			const user = userEvent.setup()
			const settingsWithMultiple = aSettings()
				.withCommands([
					aCommand().withCommandName('Command 1').withFileName('file1.md').build(),
					aCommand().withCommandName('Command 2').withFileName('file2.md').build(),
				])
				.build()

			render(
				<OpenOrCreateSettings
					settings={settingsWithMultiple}
					updateSettingsAndTriggerValidation={mockUpdateSettings}
					validationResult={mockValidationResult}
				/>,
			)

			await user.click(screen.getByTestId('delete-0'))

			const calls = mockUpdateSettings.mock.calls
			expect(calls.length).toBe(1)
			// Verify openOrCreateCommandConfigs (commandConfigs is for backward compatibility)
			expect(calls[0][0].toJSON().openOrCreateCommandConfigs).toEqual([
				{
					commandName: 'Command 2',
					templateFilePath: 'template.md',
					destinationFolderPattern: 'folder',
					fileNamePattern: 'file2.md',
					timeShift: '',
					usePreviousNoteAsTemplate: false,
				},
			])
		})
	})
})
