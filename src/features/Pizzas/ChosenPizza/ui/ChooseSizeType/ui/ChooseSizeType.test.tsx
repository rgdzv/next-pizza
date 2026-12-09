import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useSizeType } from '../../../lib/hooks/useSizeType'
import { ChooseSizeType } from './ChooseSizeType'

jest.mock('../../../lib/hooks/useSizeType', () => ({
    useSizeType: jest.fn()
}))

const mockedUseSizeType = jest.mocked(useSizeType)

const BUTTON_NAMES = ['20', '25', '30', '35', 'тонкое', 'традиционное']

describe('ChooseSizeType', () => {
    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 30,
            pizzaType: 'traditional',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })
    })

    test('render', () => {
        render(<ChooseSizeType />)

        const container = screen.getByTestId('choose-size-type')

        for (const name of BUTTON_NAMES) {
            expect(
                within(container).getByRole('button', { name })
            ).toBeInTheDocument()
        }

        expect(within(container).getAllByRole('button')).toHaveLength(
            BUTTON_NAMES.length
        )
    })

    test('change size of pizza when size button is clicked', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<ChooseSizeType />)

        const button35 = screen.getByRole('button', { name: '35' })
        const element = screen.getByTestId('layout-size')
        expect(element).toHaveClass('middle')

        await user.click(button35)

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 35,
            pizzaType: 'traditional',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })

        rerender(<ChooseSizeType />)

        expect(element).toHaveClass('large')
    })

    test('change type of pizza when type button is clicked', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<ChooseSizeType />)

        const buttonThin = screen.getByRole('button', { name: 'тонкое' })
        const element = screen.getByTestId('layout-type')
        expect(element).not.toHaveClass('thin')

        await user.click(buttonThin)

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 30,
            pizzaType: 'thin',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })

        rerender(<ChooseSizeType />)

        expect(element).toHaveClass('thin')
    })
})
