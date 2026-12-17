import type { OpenOrCreateCommandConfig } from '../types'

export class CommandConfigBuilder {
	private config: OpenOrCreateCommandConfig = {
		commandName: 'Test Command',
		templateFilePath: 'template.md',
		destinationFolderPattern: 'folder',
		fileNamePattern: 'file.md',
		timeShift: '',
		usePreviousNoteAsTemplate: false,
	}

	withCommandName(name: string): this {
		this.config.commandName = name
		return this
	}

	withTemplatePath(path: string): this {
		this.config.templateFilePath = path
		return this
	}

	withDestinationFolder(pattern: string): this {
		this.config.destinationFolderPattern = pattern
		return this
	}

	withFileName(pattern: string): this {
		this.config.fileNamePattern = pattern
		return this
	}

	withTimeShift(shift: string): this {
		this.config.timeShift = shift
		return this
	}

	withUsePreviousNoteAsTemplate(value: boolean): this {
		this.config.usePreviousNoteAsTemplate = value
		return this
	}

	build(): OpenOrCreateCommandConfig {
		return { ...this.config }
	}
}

export const aCommand = () => new CommandConfigBuilder()
