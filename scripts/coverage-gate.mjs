// bun run test:coverage's second half: fails on any coverage finding the report would list,
// measured by the report's own code, so verify and the report never disagree.
import { readFileSync } from 'node:fs'
import { CoverageGate } from 'tyto-code-health/coverage-gate'

const root = process.cwd()
const coverageFinal = JSON.parse(readFileSync('coverage/coverage-final.json', 'utf8'))
const gaps = CoverageGate.listGaps(coverageFinal, root)
gaps.forEach(({ path, line, group, title, message }) =>
	console.error(`${path}:${line ?? 1} ${group}${title ? ` ${title}` : ''}: ${message}`),
)
process.exit(gaps.length > 0 ? 1 : 0)
