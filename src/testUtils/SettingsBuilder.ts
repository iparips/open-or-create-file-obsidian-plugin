import type { OpenOrCreateCommandConfig } from '../types'
import { CreateOrOpenFilePluginSettings } from '../settings/models/CreateOrOpenFilePluginSettings'
import { OpenOrCreateCommandConfiguration } from '../settings/models/OpenOrCreateCommandConfiguration'

export class SettingsBuilder {
	private commands: OpenOrCreateCommandConfig[] = []

	withCommand(command: OpenOrCreateCommandConfig): this {
		this.commands.push(command)
		return this
	}

	withCommands(commands: OpenOrCreateCommandConfig[]): this {
		this.commands = [...commands]
		return this
	}

	build(): CreateOrOpenFilePluginSettings {
		const configuration = new OpenOrCreateCommandConfiguration([...this.commands])
		return new CreateOrOpenFilePluginSettings(configuration)
	}
}

export const aSettings = () => new SettingsBuilder()
