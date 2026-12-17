import { cleanup, render, screen } from '@testing-library/preact'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { CommandCard } from '../CommandCard'
import type { ValidationError } from '../../../../types'
import { aCommand } from '../../../../testUtils/CommandConfigBuilder'

interface MockSettingToggleProps {
	name: string
	onChange: (value: boolean) => void
}

vi.mock('../../../common/components/SettingToggle', () => ({
	SettingToggle: ({ name, onChange }: MockSettingToggleProps) => (
		<button onClick={() => onChange(true)}>{name}</button>
	),
}))

describe('CommandCard', () => {
	const onUpdate = vi.fn()
	const onDelete = vi.fn()

	beforeEach(() => {
		vi.clearAllMocks()
	})

	afterEach(() => {
		cleanup()
	})

	const renderCard = (validationErrors: ValidationError[] = []) =>
		render(
			<CommandCard
				command={aCommand().withCommandName('').build()}
				index={2}
				onUpdate={onUpdate}
				onDelete={onDelete}
				validationErrors={validationErrors}
			/>,
		)

	it('passes the field and value to onUpdate when a text field changes', async () => {
		renderCard()

		await userEvent.setup().type(screen.getByPlaceholderText('Enter command name'), 'A')

		expect(onUpdate).toHaveBeenCalledWith(2, 'commandName', 'A')
	})

	it('shows the field error when a field blurs with an invalid value', async () => {
		const user = userEvent.setup()
		renderCard()

		await user.click(screen.getByPlaceholderText('Enter command name'))
		await user.tab()

		expect(screen.getByText('This field is mandatory')).toBeDefined()
	})

	it('does not show an error passed in props for a field not yet validated', () => {
		renderCard([
			{
				field: 'commandName',
				fieldDisplayName: 'Command name',
				message: 'From props',
				commandIndex: 2,
			},
		])

		expect(screen.queryByText('From props')).toBeNull()
	})

	it('passes the toggle value to onUpdate when the toggle changes', async () => {
		renderCard()

		await userEvent.setup().click(screen.getByText('Use previous note as template'))

		expect(onUpdate).toHaveBeenCalledWith(2, 'usePreviousNoteAsTemplate', true)
	})

	it('passes the index to onDelete when Delete is clicked', async () => {
		renderCard()

		await userEvent.setup().click(screen.getByText('Delete'))

		expect(onDelete).toHaveBeenCalledWith(2)
	})
})
