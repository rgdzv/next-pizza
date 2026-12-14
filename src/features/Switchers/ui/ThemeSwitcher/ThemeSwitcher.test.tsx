import { render, screen } from '@testing-library/react'
import { ThemeSwitcher } from './ThemeSwitcher'

describe('ThemeSwitcher', () => {
    test('render', () => {
        render(<ThemeSwitcher />)

        const button = screen.getByRole('button')
        expect(button).toHaveClass('theme')
    })
})
