import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact'
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest'
import userEvent from '@testing-library/user-event'
import { saveAs } from 'file-saver'
import { Notice } from 'obsidian'
import { ActionsHeader } from '../ActionsHeader'
import type { CreateOrOpenFilePluginSettings } from '../../../models/CreateOrOpenFilePluginSettings'
import { aCommand } from '../../../../testUtils/CommandConfigBuilder'
import { aSettings } from '../../../../testUtils/SettingsBuilder'

const platform = vi.hoisted(() => ({ isMobile: false }))

vi.mock('obsidian', () => ({
	Notice: vi.fn(),
	Platform: platform,
}))

// Mock file-saver
vi.mock('file-saver', () => ({
	saveAs: vi.fn(),
}))

describe('ActionsHeader', () => {
	const mockOnSettingsImported =
		vi.fn<(settings: CreateOrOpenFilePluginSettings) => Promise<void>>()
	let mockSettings: CreateOrOpenFilePluginSettings

	beforeEach(() => {
		vi.clearAllMocks()
		platform.isMobile = false
		mockSettings = aSettings().withCommand(aCommand().build()).build()
	})

	afterEach(() => {
		cleanup()
	})

	it('renders import and export buttons', () => {
		render(
			<ActionsHeader
				settings={mockSettings}
				updateSettingsAndTriggerValidationFn={mockOnSettingsImported}
			/>,
		)

		expect(screen.getByText('Import settings')).toBeDefined()
		expect(screen.getByText('Export settings')).toBeDefined()
	})

	describe('export', () => {
		it('exports settings as JSON when export button is clicked', async () => {
			const user = userEvent.setup()

			render(
				<ActionsHeader
					settings={mockSettings}
					updateSettingsAndTriggerValidationFn={mockOnSettingsImported}
				/>,
			)

			await user.click(screen.getByText('Export settings'))

			expect(saveAs).toHaveBeenCalledWith(expect.any(Blob), 'open-or-create-file-settings.json')
		})

		it('hides the export button when running on mobile', () => {
			platform.isMobile = true

			render(
				<ActionsHeader
					settings={mockSettings}
					updateSettingsAndTriggerValidationFn={mockOnSettingsImported}
				/>,
			)

			expect(screen.queryByText('Export settings')).toBeNull()
		})
	})

	describe('import', () => {
		let fileInput: HTMLInputElement
		let clickSpy: MockInstance<() => void>
		let consoleErrorSpy: MockInstance<typeof console.error>

		beforeEach(async () => {
			clickSpy = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => {})
			consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

			render(
				<ActionsHeader
					settings={mockSettings}
					updateSettingsAndTriggerValidationFn={mockOnSettingsImported}
				/>,
			)
			await userEvent.setup().click(screen.getByText('Import settings'))
			fileInput = clickSpy.mock.contexts[0] as HTMLInputElement
		})

		afterEach(() => {
			clickSpy.mockRestore()
			consoleErrorSpy.mockRestore()
			fileInput.remove()
		})

		const selectFiles = (files: File[]): void => {
			fireEvent.change(fileInput, { target: { files } })
		}

		it('opens a hidden JSON file input when import button is clicked', () => {
			expect({
				type: fileInput.type,
				accept: fileInput.accept,
				hidden: fileInput.hidden,
				attached: document.body.contains(fileInput),
			}).toEqual({ type: 'file', accept: '.json', hidden: true, attached: true })
		})

		it('removes the file input when the dialog is cancelled', () => {
			fireEvent(fileInput, new Event('cancel'))

			expect(document.body.contains(fileInput)).toBe(false)
		})

		it('ignores the change when no file is selected', () => {
			selectFiles([])

			expect(mockOnSettingsImported).not.toHaveBeenCalled()
		})

		describe('when a file is selected', () => {
			it('removes the file input', () => {
				selectFiles([new File(['{}'], 'settings.json')])

				expect(document.body.contains(fileInput)).toBe(false)
			})

			it('updates settings with the imported commands when the file is valid', async () => {
				const importedJSON = aSettings()
					.withCommand(aCommand().withCommandName('Imported Command').build())
					.build()
					.toJSON()

				selectFiles([new File([JSON.stringify(importedJSON)], 'settings.json')])

				await waitFor(() => expect(mockOnSettingsImported).toHaveBeenCalledTimes(1))
				expect(mockOnSettingsImported.mock.calls[0][0].toJSON().openOrCreateCommandConfigs).toEqual(
					[
						{
							commandName: 'Imported Command',
							templateFilePath: 'template.md',
							destinationFolderPattern: 'folder',
							fileNamePattern: 'file.md',
							timeShift: '',
							usePreviousNoteAsTemplate: false,
						},
					],
				)
			})

			it('leaves settings unchanged when the file is invalid', async () => {
				selectFiles([new File(['not json'], 'settings.json')])

				await waitFor(() =>
					expect(Notice).toHaveBeenCalledWith('Failed to load settings. Using defaults.'),
				)
				expect(mockOnSettingsImported).not.toHaveBeenCalled()
			})
		})
	})
})
