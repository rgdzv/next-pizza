import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useSearch } from '../../lib/hooks/useSearch'
import { SearchPizzas } from './SearchPizzas'

jest.mock('../../lib/hooks/useSearch', () => ({
    useSearch: jest.fn()
}))

const mockedUseSearch = jest.mocked(useSearch)

describe('SearchPizzas', () => {
    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseSearch.mockReturnValue({
            searchValue: '',
            onChangeInput: jest.fn()
        })
    })

    test('render', () => {
        render(<SearchPizzas />)

        const input = screen.getByRole('combobox')
        expect(input).toBeInTheDocument()
    })

    test('input has value when key is pressed', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<SearchPizzas />)

        const input = screen.getByRole('combobox')
        expect(input).toHaveValue('')

        await user.type(input, '123')

        mockedUseSearch.mockReturnValue({
            searchValue: '123',
            onChangeInput: jest.fn()
        })

        rerender(<SearchPizzas />)

        expect(input).toHaveValue('123')
    })
})
