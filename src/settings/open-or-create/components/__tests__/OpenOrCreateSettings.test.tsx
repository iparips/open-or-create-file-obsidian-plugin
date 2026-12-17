import { cleanup, render, screen } from '@testing-library/preact'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { OpenOrCreateSettings } from '../OpenOrCreateSettings'
import type { OpenOrCreateCommandConfig } from '../../../../types'
import { CreateOrOpenFilePluginSettings } from '../../../models/CreateOrOpenFilePluginSettings'
import { SettingsValidationOutcome } from '../../../common/validation/SettingsValidationOutcome'
import { aCommand } from '../../../../testUtils/CommandConfigBuilder'
import { aSettings } from '../../../../testUtils/SettingsBuilder'

// Mock child components to isolate tests
vi.mock('../../../common/components/ValidationSummary', () => ({
	ValidationSummary: () => <div data-testid="validation-summary" />,
}))

interface MockCommandCardProps {
	command: OpenOrCreateCommandConfig
	index: number
	onUpdate: (index: number, field: keyof OpenOrCreateCommandConfig, value: string) => void
	onDelete: (index: number) => void
}

vi.mock('../CommandCard', () => ({
	CommandCard: ({ command, index, onUpdate, onDelete }: MockCommandCardProps) => (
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
	let mockValidationOutcome: SettingsValidationOutcome

	beforeEach(() => {
		vi.clearAllMocks()
		mockSettings = aSettings()
			.withCommand(aCommand().withCommandName('Test Command 1').build())
			.build()
		const settingsJSON = mockSettings.toJSON()
		mockValidationOutcome = new SettingsValidationOutcome([], settingsJSON)
	})

	afterEach(() => {
		cleanup()
	})

	const renderSettings = (settings: CreateOrOpenFilePluginSettings = mockSettings) =>
		render(
			<OpenOrCreateSettings
				settings={settings}
				updateSettingsAndTriggerValidationFn={mockUpdateSettings}
				validationOutcome={mockValidationOutcome}
			/>,
		)

	const getSavedCommandConfigs = () =>
		mockUpdateSettings.mock.calls[0][0].toJSON().openOrCreateCommandConfigs

	it('renders command cards for each command', () => {
		renderSettings()

		expect(screen.getByTestId('command-card-0')).toBeDefined()
		expect(screen.getByDisplayValue('Test Command 1')).toBeDefined()
	})

	it('renders add command button', () => {
		renderSettings()

		expect(screen.getByText('Add command')).toBeDefined()
	})

	describe('addCommand', () => {
		beforeEach(async () => {
			const user = userEvent.setup()
			renderSettings()
			await user.click(screen.getByText('Add command'))
		})

		it('saves the settings once', () => {
			expect(mockUpdateSettings).toHaveBeenCalledTimes(1)
		})

		it('adds new command with default values at the beginning', () => {
			// Verify openOrCreateCommandConfigs (commandConfigs is for backward compatibility)
			expect(getSavedCommandConfigs()).toEqual([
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

			renderSettings()

			const input = screen.getByTestId('command-name-0')
			await user.type(input, 'X')

			expect(mockUpdateSettings).toHaveBeenCalledTimes(1)
			// Verify openOrCreateCommandConfigs (commandConfigs is for backward compatibility)
			expect(getSavedCommandConfigs()).toEqual([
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
		const settingsWithMultiple = aSettings()
			.withCommands([
				aCommand().withCommandName('Command 1').withFileName('file1.md').build(),
				aCommand().withCommandName('Command 2').withFileName('file2.md').build(),
			])
			.build()

		it('removes correct command when multiple exist', async () => {
			const user = userEvent.setup()

			renderSettings(settingsWithMultiple)

			await user.click(screen.getByTestId('delete-0'))

			expect(mockUpdateSettings).toHaveBeenCalledTimes(1)
			// Verify openOrCreateCommandConfigs (commandConfigs is for backward compatibility)
			expect(getSavedCommandConfigs()).toEqual([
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
