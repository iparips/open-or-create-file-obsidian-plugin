import { useEffect } from 'preact/hooks'
import type { Events } from 'obsidian'
import { CreateOrOpenFilePluginSettings } from '../../models/CreateOrOpenFilePluginSettings'

export function useSettingsReloaded(
	settingsEvents: Events,
	onSettingsReloaded: (newSettings: CreateOrOpenFilePluginSettings) => void,
): void {
	// settingsEvents is a stable service reference, not reactive data
	useEffect(() => {
		const eventRef = settingsEvents.on(
			'settings-reloaded',
			onSettingsReloaded as (...data: unknown[]) => unknown,
		)

		return () => {
			settingsEvents.offref(eventRef)
		}
	}, [])
}
