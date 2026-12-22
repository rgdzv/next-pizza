import { render, screen } from '@testing-library/react'
import { useTheme } from 'next-themes'
import { userEvent } from '@testing-library/user-event'
import { ThemeSwitcher } from './ThemeSwitcher'

jest.mock('next-themes', () => ({
    useTheme: jest.fn()
}))

const mockedUseTheme = useTheme as jest.MockedFunction<typeof useTheme>

describe('ThemeSwitcher', () => {
    const setTheme = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseTheme.mockReturnValue({
            theme: 'light',
            setTheme,
            themes: ['light', 'dark'],
            systemTheme: 'light',
            resolvedTheme: 'light'
        })
    })

    it('shows icon of dark theme after mounting', () => {
        render(<ThemeSwitcher />)

        const darkThemeIcon = screen.getByTestId('dark-theme-icon')
        expect(darkThemeIcon).toBeInTheDocument()
    })

    it('shows icon of light theme after mounting', () => {
        mockedUseTheme.mockReturnValue({
            theme: 'dark',
            setTheme: jest.fn(),
            themes: ['light', 'dark'],
            systemTheme: 'dark',
            resolvedTheme: 'dark'
        })

        render(<ThemeSwitcher />)

        const lightThemeIcon = screen.getByTestId('light-theme-icon')
        expect(lightThemeIcon).toBeInTheDocument()
    })

    it('changing theme after click', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<ThemeSwitcher />)

        const darkThemeIcon = screen.getByTestId('dark-theme-icon')
        expect(darkThemeIcon).toBeInTheDocument()

        const switcher = screen.getByRole('button')

        await user.click(switcher)

        mockedUseTheme.mockReturnValue({
            theme: 'dark',
            setTheme: jest.fn(),
            themes: ['light', 'dark'],
            systemTheme: 'dark',
            resolvedTheme: 'dark'
        })

        rerender(<ThemeSwitcher />)

        const lightThemeIcon = screen.getByTestId('light-theme-icon')
        expect(setTheme).toHaveBeenCalledTimes(1)
        expect(lightThemeIcon).toBeInTheDocument()
    })
})
