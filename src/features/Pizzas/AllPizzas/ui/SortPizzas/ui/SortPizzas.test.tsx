import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useSort } from '../../../lib/hooks/useSort'
import { SortPizzas } from './SortPizzas'

window.ResizeObserver = jest.fn().mockImplementation(() => ({
    disconnect: jest.fn(),
    observe: jest.fn(),
    unobserve: jest.fn()
}))

jest.mock('../../../lib/hooks/useSort', () => ({
    useSort: jest.fn()
}))

const mockedUseSort = jest.mocked(useSort)

describe('SortPizzas', () => {
    const onChangeSortingObj = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseSort.mockReturnValue({
            sortingObj: {
                name: 'алфавиту',
                sortProperty: 'title',
                order: 'asc'
            },
            onChangeSortingObj
        })
    })

    test('render', () => {
        render(<SortPizzas />)

        const sortElement = screen.getByTestId('popover')
        expect(sortElement).toBeInTheDocument()
        expect(sortElement).toHaveClass('sort')
    })

    test('change sort property when button is clicked', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<SortPizzas />)

        const triggerButtonAlphabet = screen.getByRole('button', {
            name: 'Сортировка по: алфавиту'
        })

        await user.click(triggerButtonAlphabet)

        const ratingItem = screen.getByText('рейтингу').closest('li')

        expect(ratingItem).not.toBeNull()

        const descButton = within(ratingItem as HTMLLIElement).getByRole(
            'button',
            {
                name: 'Сортировать рейтингу по убыванию'
            }
        )

        await user.click(descButton)

        expect(onChangeSortingObj).toHaveBeenCalledWith({
            name: 'рейтингу',
            sortProperty: 'rating',
            order: 'desc'
        })

        mockedUseSort.mockReturnValue({
            sortingObj: {
                name: 'рейтингу',
                sortProperty: 'rating',
                order: 'desc'
            },
            onChangeSortingObj
        })

        rerender(<SortPizzas />)

        const triggerButtonRating = screen.getByRole('button', {
            name: 'Сортировка по: рейтингу'
        })

        expect(triggerButtonRating).toBeInTheDocument()
    })
})
