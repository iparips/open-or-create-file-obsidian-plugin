import { cleanup, render } from '@testing-library/preact'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SettingToggle } from '../SettingToggle'

const toggles = vi.hoisted(() => ({
	setValue: vi.fn(),
	changeHandlers: [] as ((value: boolean) => void)[],
}))

vi.mock('obsidian', () => ({
	ToggleComponent: class {
		setValue(value: boolean) {
			toggles.setValue(value)
		}
		onChange(onChange: (value: boolean) => void) {
			toggles.changeHandlers.push(onChange)
		}
	},
}))

describe('SettingToggle', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		toggles.changeHandlers = []
	})

	afterEach(() => {
		cleanup()
	})

	it('sets the toggle to the initial value', () => {
		render(<SettingToggle name="Toggle" description="" value={true} onChange={vi.fn()} />)

		expect(toggles.setValue).toHaveBeenCalledWith(true)
	})

	it('passes the new value to onChange when the toggle changes', () => {
		const onChange = vi.fn()
		render(<SettingToggle name="Toggle" description="" value={false} onChange={onChange} />)

		toggles.changeHandlers[0](true)

		expect(onChange).toHaveBeenCalledWith(true)
	})

	it('sets the toggle when the value prop changes', () => {
		const onChange = vi.fn()
		const { rerender } = render(
			<SettingToggle name="Toggle" description="" value={false} onChange={onChange} />,
		)
		toggles.setValue.mockClear()

		rerender(<SettingToggle name="Toggle" description="" value={true} onChange={onChange} />)

		expect(toggles.setValue).toHaveBeenCalledWith(true)
	})

	it('calls the latest onChange after the prop changes', () => {
		const firstOnChange = vi.fn()
		const latestOnChange = vi.fn()
		const { rerender } = render(
			<SettingToggle name="Toggle" description="" value={false} onChange={firstOnChange} />,
		)
		rerender(<SettingToggle name="Toggle" description="" value={false} onChange={latestOnChange} />)

		toggles.changeHandlers[0](true)

		expect(firstOnChange).not.toHaveBeenCalled()
		expect(latestOnChange).toHaveBeenCalledWith(true)
	})
})
