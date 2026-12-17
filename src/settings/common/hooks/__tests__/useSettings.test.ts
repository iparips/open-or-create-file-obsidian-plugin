import { act, renderHook, waitFor } from '@testing-library/preact'
import { beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest'
import type { Events, EventRef } from 'obsidian'
import { useSettings } from '../useSettings'
import type { CreateOrOpenFilePluginSettings } from '../../../models/CreateOrOpenFilePluginSettings'
import { aCommand } from '../../../../testUtils/CommandConfigBuilder'
import { aSettings } from '../../../../testUtils/SettingsBuilder'

const createMockEvents = (): Events => {
	const partial: Partial<Events> = {
		on: vi.fn(() => ({}) as EventRef),
		offref: vi.fn(),
	}
	return partial as Events
}

const buildInvalidSettings = (): CreateOrOpenFilePluginSettings =>
	aSettings()
		.withCommand(
			aCommand()
				.withCommandName('')
				.withTemplatePath('')
				.withDestinationFolder('')
				.withFileName('')
				.build(),
		)
		.build()

const getSettingsReloadedCallback = (onSpy: MockInstance<Events['on']>) =>
	onSpy.mock.calls[0][1] as (settings: CreateOrOpenFilePluginSettings) => void

describe('useSettings', () => {
	const mockOnSettingsChange = vi.fn()
	let mockSettingsEvents: Events
	let initialSettings: CreateOrOpenFilePluginSettings

	beforeEach(() => {
		vi.clearAllMocks()
		mockSettingsEvents = createMockEvents()
		initialSettings = aSettings().withCommand(aCommand().build()).build()
	})

	const renderUseSettings = () =>
		renderHook(() =>
			useSettings({
				initialSettings,
				saveSettingsAndRegisterCommandsFn: mockOnSettingsChange,
				settingsEvents: mockSettingsEvents,
			}),
		)

	it('returns initial settings', () => {
		const { result } = renderUseSettings()

		expect(result.current.settings).toEqual(initialSettings)
	})

	it('returns initial validation result', () => {
		const { result } = renderUseSettings()

		expect(result.current.validationOutcome.isValid).toBe(true)
	})

	describe('updateSettings', () => {
		it('updates local state and calls onSettingsChange', async () => {
			const { result } = renderUseSettings()

			const newSettings = aSettings()
				.withCommand(aCommand().withCommandName('Updated Command').build())
				.build()

			await act(async () => {
				await result.current.updateSettingsAndTriggerValidationFn(newSettings)
			})

			expect(result.current.settings).toEqual(newSettings)
			expect(mockOnSettingsChange).toHaveBeenCalledWith(newSettings)
		})

		it('re-validates after settings update', async () => {
			const { result } = renderUseSettings()

			const invalidSettings = buildInvalidSettings()

			await act(async () => {
				await result.current.updateSettingsAndTriggerValidationFn(invalidSettings)
			})

			expect(result.current.validationOutcome.isValid).toBe(false)
		})
	})

	describe('settings-reloaded event', () => {
		it('subscribes to settings-reloaded event on mount', () => {
			renderUseSettings()

			expect(mockSettingsEvents.on).toHaveBeenCalledWith('settings-reloaded', expect.any(Function))
		})

		it('unsubscribes from event on unmount', async () => {
			const { unmount } = renderUseSettings()

			unmount()

			await waitFor(() => expect(mockSettingsEvents.offref).toHaveBeenCalled())
		})

		it('updates settings when settings-reloaded event fires', async () => {
			const onSpy = vi.spyOn(mockSettingsEvents, 'on')

			const { result } = renderUseSettings()

			const settingsReloadedCallback = getSettingsReloadedCallback(onSpy)

			const syncedSettings = aSettings()
				.withCommand(aCommand().withCommandName('Synced From Another Device').build())
				.build()

			await act(() => {
				settingsReloadedCallback(syncedSettings)
			})

			await waitFor(() => {
				expect(result.current.settings).toEqual(syncedSettings)
			})
		})

		it('re-validates when settings-reloaded event fires with invalid settings', async () => {
			const onSpy = vi.spyOn(mockSettingsEvents, 'on')

			const { result } = renderUseSettings()

			const settingsReloadedCallback = getSettingsReloadedCallback(onSpy)

			const invalidSettings = buildInvalidSettings()

			await act(() => {
				settingsReloadedCallback(invalidSettings)
			})

			await waitFor(() => {
				expect(result.current.validationOutcome.isValid).toBe(false)
			})
		})
	})
})
