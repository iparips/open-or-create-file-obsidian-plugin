import { PathSegmentBuilder } from '../../open-or-create/pathSegmentBuilder'
import { TimeShift } from '../../open-or-create/timeShift'
import { TimeShiftUnitDetector } from './timeShiftUnitDetector'
import { range } from './range'

export class PreviousNoteCandidatesFinder {
	static generateCandidates(
		destinationDirPattern: string,
		fileNamePattern: string,
		commandTimeShift?: TimeShift,
		maxAttempts = 10,
	): string[] {
		const detectedTimeShiftUnit = TimeShiftUnitDetector.detect(
			destinationDirPattern,
			fileNamePattern,
		)
		const now = new Date()

		const baseTimeShiftAmount = commandTimeShift?.amount ?? 0
		const timeShiftUnit = commandTimeShift?.unit ?? detectedTimeShiftUnit

		return range(1, maxAttempts + 1).map((i) =>
			PreviousNoteCandidatesFinder.buildPathCandidate(destinationDirPattern, fileNamePattern, now, {
				amount: baseTimeShiftAmount - i,
				unit: timeShiftUnit,
			}),
		)
	}

	private static buildPathCandidate(
		destinationDirPattern: string,
		fileNamePattern: string,
		now: Date,
		timeShift: TimeShift,
	): string {
		const destinationFolder = PathSegmentBuilder.build(destinationDirPattern, now, timeShift)
		const fileName = PathSegmentBuilder.build(fileNamePattern, now, timeShift)
		return `${destinationFolder}/${fileName}`
	}
}
