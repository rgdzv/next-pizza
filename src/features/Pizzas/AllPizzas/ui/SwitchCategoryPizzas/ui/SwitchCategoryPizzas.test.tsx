import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useCategory } from '../../../lib/hooks/useCategory'
import { SwitchCategoryPizzas } from './SwitchCategoryPizzas'

jest.mock('../../../lib/hooks/useCategory', () => ({
    useCategory: jest.fn()
}))

const mockedUseCategory = jest.mocked(useCategory)

describe('SwitchCategoryPizzas', () => {
    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseCategory.mockReturnValue({
            category: 0,
            onChangeCategory: jest.fn()
        })
    })

    test('render', () => {
        render(<SwitchCategoryPizzas />)

        const switchCategory = screen.getByTestId('switch-category')
        expect(switchCategory).toBeInTheDocument()
    })

    test('change category when button is clicked', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<SwitchCategoryPizzas />)

        const buttonAll = screen.getByRole('button', { name: 'Все' })
        const buttonMeat = screen.getByRole('button', { name: 'Мясные' })
        expect(buttonAll).toHaveAttribute('data-active', 'true')

        await user.click(buttonMeat)

        mockedUseCategory.mockReturnValue({
            category: 1,
            onChangeCategory: jest.fn()
        })

        rerender(<SwitchCategoryPizzas />)

        expect(buttonAll).toHaveAttribute('data-active', 'false')
        expect(buttonMeat).toHaveAttribute('data-active', 'true')
    })
})
