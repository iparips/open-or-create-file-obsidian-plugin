import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { formatInTimeZone } from 'date-fns-tz'
import { Notice } from 'obsidian'
import { NoteCreator, type ObsidianAdapter } from '../../../notes'
import { createOrOpenFileCommandCallback } from '../commandCallback'
import { aCommand } from '../../../testUtils/CommandConfigBuilder'

const noteCreator = vi.hoisted(() => ({ openOrCreateFileFromTemplate: vi.fn() }))

vi.mock('obsidian', () => ({ Notice: vi.fn() }))

vi.mock('../../../notes', () => ({
	NoteCreator: vi.fn(function () {
		return noteCreator
	}),
}))

// Mock the date-fns module to make its `format` function timezone-aware for tests.
vi.mock('date-fns', async (importOriginalFn) => {
	const actual = await importOriginalFn<typeof import('date-fns')>()
	return {
		...actual,
		format: (date: Date, formatString: string): string =>
			formatInTimeZone(date, 'UTC', formatString),
	}
})

describe('createOrOpenFileCommandCallback', () => {
	const doesFileExist = vi.fn()
	const obsidianAdapter = { doesFileExist } as unknown as ObsidianAdapter
	const dailyNote = () => aCommand().withDestinationFolder('Daily').withFileName('{date}.md')

	beforeEach(() => {
		vi.clearAllMocks()
		vi.useFakeTimers()
		vi.setSystemTime(new Date('2025-06-07T10:00:00.000Z'))
		noteCreator.openOrCreateFileFromTemplate.mockResolvedValue('Opened Daily/2025-06-07.md')
	})

	afterEach(() => {
		vi.useRealTimers()
	})

	it('opens or creates the note built from the patterns, from the template file', async () => {
		await createOrOpenFileCommandCallback(obsidianAdapter, dailyNote().build())()

		expect(NoteCreator).toHaveBeenCalledWith(obsidianAdapter)
		expect(noteCreator.openOrCreateFileFromTemplate).toHaveBeenCalledWith(
			'Daily/2025-06-07.md',
			'template.md',
		)
	})

	it('shows the outcome in a notice', async () => {
		await createOrOpenFileCommandCallback(obsidianAdapter, dailyNote().build())()

		expect(Notice).toHaveBeenCalledWith('Opened Daily/2025-06-07.md')
	})

	it('shows the error message in a notice when opening fails with an error', async () => {
		noteCreator.openOrCreateFileFromTemplate.mockRejectedValue(new Error('Template missing'))

		await createOrOpenFileCommandCallback(obsidianAdapter, dailyNote().build())()

		expect(Notice).toHaveBeenCalledWith('Template missing')
	})

	it('shows the rejected value in a notice when opening fails with a non-error', async () => {
		noteCreator.openOrCreateFileFromTemplate.mockRejectedValue('Vault locked')

		await createOrOpenFileCommandCallback(obsidianAdapter, dailyNote().build())()

		expect(Notice).toHaveBeenCalledWith('Vault locked')
	})

	describe('when the previous note is the template', () => {
		const command = dailyNote().withUsePreviousNoteAsTemplate(true).build()

		it('uses the most recent previous note that exists', async () => {
			doesFileExist.mockImplementation((path: string) => path === 'Daily/2025-06-05.md')

			await createOrOpenFileCommandCallback(obsidianAdapter, command)()

			expect(noteCreator.openOrCreateFileFromTemplate).toHaveBeenCalledWith(
				'Daily/2025-06-07.md',
				'Daily/2025-06-05.md',
			)
		})

		it('falls back to the template file when no previous note exists', async () => {
			doesFileExist.mockReturnValue(false)

			await createOrOpenFileCommandCallback(obsidianAdapter, command)()

			expect(noteCreator.openOrCreateFileFromTemplate).toHaveBeenCalledWith(
				'Daily/2025-06-07.md',
				'template.md',
			)
		})
	})
})
