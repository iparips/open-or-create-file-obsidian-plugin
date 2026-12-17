import { cleanup, render, screen } from '@testing-library/preact'
import { afterEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { SettingInput } from '../SettingInput'

describe('SettingInput', () => {
	afterEach(() => {
		cleanup()
	})

	it('passes each typed character to onChange before the input blurs', async () => {
		const onChange = vi.fn()
		render(
			<SettingInput
				name="Command name"
				description=""
				placeholder="Enter name"
				onChange={onChange}
			/>,
		)

		await userEvent.setup().type(screen.getByPlaceholderText('Enter name'), 'ab')

		expect(onChange.mock.calls).toEqual([['a'], ['ab']])
	})

	it('passes the value to onBlur when the input blurs', async () => {
		const onBlur = vi.fn()
		render(
			<SettingInput
				name="Command name"
				description=""
				placeholder="Enter name"
				value="My command"
				onChange={vi.fn()}
				onBlur={onBlur}
			/>,
		)

		await userEvent.setup().click(screen.getByPlaceholderText('Enter name'))
		await userEvent.setup().tab()

		expect(onBlur).toHaveBeenCalledWith('My command')
	})
})
