import { Notice } from 'obsidian'
import { NoteCreator, ObsidianAdapter } from '../../notes'
import { OpenOrCreateCommandConfig } from '../../types'
import { PathSegmentBuilder } from './pathSegmentBuilder'
import { PreviousNoteCandidatesFinder } from './previous-note-candidate-finder'
import { TimeShift, TimeShiftParser } from './timeShift'

function buildNoteFilePath(commandConfig: OpenOrCreateCommandConfig, timeShift?: TimeShift) {
	const { destinationFolderPattern, fileNamePattern } = commandConfig
	const now = new Date()
	const destinationFolder = PathSegmentBuilder.build(destinationFolderPattern, now, timeShift)
	const fileName = PathSegmentBuilder.build(fileNamePattern, now, timeShift)
	return `${destinationFolder}/${fileName}`
}

function resolveTemplatePath(
	obsidianAdapter: ObsidianAdapter,
	commandConfig: OpenOrCreateCommandConfig,
	commandTimeShift?: TimeShift,
): string | undefined {
	const { destinationFolderPattern, fileNamePattern, templateFilePath, usePreviousNoteAsTemplate } =
		commandConfig
	if (!usePreviousNoteAsTemplate) {
		return templateFilePath
	}

	const previousPaths = PreviousNoteCandidatesFinder.generateCandidates(
		destinationFolderPattern,
		fileNamePattern,
		commandTimeShift,
	)
	return previousPaths.find((path) => obsidianAdapter.doesFileExist(path)) ?? templateFilePath
}

export function createOrOpenFileCommandCallback(
	obsidianAdapter: ObsidianAdapter,
	commandConfig: OpenOrCreateCommandConfig,
) {
	return async () => {
		const parsedTimeShift = TimeShiftParser.parse(commandConfig.timeShift)

		const noteFilePath = buildNoteFilePath(commandConfig, parsedTimeShift)

		const effectiveTemplatePath = resolveTemplatePath(
			obsidianAdapter,
			commandConfig,
			parsedTimeShift,
		)

		await new NoteCreator(obsidianAdapter)
			.openOrCreateFileFromTemplate(noteFilePath, effectiveTemplatePath)
			.then((outcome) => new Notice(outcome))
			.catch((err: unknown) => new Notice(err instanceof Error ? err.message : String(err)))
	}
}
