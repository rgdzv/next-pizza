import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useExtraIngredients } from '../../../lib/hooks/useExtraIngredients'
import { useIngredients } from '../../../lib/hooks/useIngredients'
import { useSizeType } from '../../../lib/hooks/useSizeType'
import { AddIngredients } from './AddIngredients'

jest.mock('../../../lib/hooks/useExtraIngredients', () => ({
    useExtraIngredients: jest.fn()
}))

jest.mock('../../../lib/hooks/useIngredients', () => ({
    useIngredients: jest.fn()
}))

jest.mock('../../../lib/hooks/useSizeType', () => ({
    useSizeType: jest.fn()
}))

const mockedUseExtraIngredients = jest.mocked(useExtraIngredients)
const mockedUseIngredients = jest.mocked(useIngredients)
const mockedUseSizeType = jest.mocked(useSizeType)

describe('AddIngredients', () => {
    const setIngredient = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseExtraIngredients.mockReturnValue({
            extraIngredients: [
                {
                    id: 'sweet_pepper',
                    name: 'Сладкий перец',
                    imgSrc: 'https://cdn.dodostatic.net/static/Img/Ingredients/0199152da27677a7a24a41b4eddfcedd.png',
                    prices: { traditional_30: 100 }
                }
            ],
            isAddonsLoading: false,
            extraIngredientsError: undefined
        })

        mockedUseIngredients.mockReturnValue({
            ingredients: [],
            setIngredient,
            pizzaIngredientPrice: 0
        })

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 30,
            pizzaType: 'traditional',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })
    })

    test('render', () => {
        render(<AddIngredients />)

        const ingredietns = screen.getByTestId('add-ingredients')
        const button = screen.getByRole('button', {
            name: /сладкий перец/i
        })
        expect(ingredietns).toBeInTheDocument()
        expect(button).toHaveClass('ingredientCard')
        expect(ingredietns).toContainElement(button)
    })

    test('show skeletons when isAddonLoading is true', () => {
        mockedUseExtraIngredients.mockReturnValue({
            extraIngredients: [],
            isAddonsLoading: true,
            extraIngredientsError: undefined
        })

        render(<AddIngredients />)

        const element = screen.getByTestId('ingredients-loading')
        expect(element).toBeInTheDocument()
    })

    test('show error div when extraIngredientsError with error message', () => {
        mockedUseExtraIngredients.mockReturnValue({
            extraIngredients: [],
            isAddonsLoading: false,
            extraIngredientsError: 'Error'
        })

        render(<AddIngredients />)

        const element = screen.getByTestId('ingredients-error')
        expect(element).toBeInTheDocument()
    })

    test('show string message when extraIngredients array is empty', () => {
        mockedUseExtraIngredients.mockReturnValue({
            extraIngredients: [],
            isAddonsLoading: false,
            extraIngredientsError: undefined
        })

        render(<AddIngredients />)

        const element = screen.getByText('Ингредиенты не найдены!')
        expect(element).toBeInTheDocument()
    })

    test('add ingredient when button is clicked', async () => {
        const user = userEvent.setup()

        const { rerender } = render(<AddIngredients />)

        const button = screen.getByRole('button', {
            name: /сладкий перец/i
        })
        expect(button).toHaveAttribute('data-active', 'false')

        await user.click(button)

        expect(setIngredient).toHaveBeenCalledWith('Сладкий перец')

        mockedUseIngredients.mockReturnValue({
            ingredients: ['Сладкий перец'],
            setIngredient,
            pizzaIngredientPrice: 100
        })

        rerender(<AddIngredients />)

        expect(button).toHaveAttribute('data-active', 'true')
    })

    test('show another ingredient price when pizzaSize is changed', () => {
        const { rerender } = render(<AddIngredients />)

        const price = screen.getByText('100 ₽')

        expect(price).toBeInTheDocument()

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 35,
            pizzaType: 'traditional',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })

        mockedUseExtraIngredients.mockReturnValue({
            extraIngredients: [
                {
                    id: 'sweet_pepper',
                    name: 'Сладкий перец',
                    imgSrc: 'https://cdn.dodostatic.net/static/Img/Ingredients/0199152da27677a7a24a41b4eddfcedd.png',
                    prices: { traditional_35: 200 }
                }
            ],
            isAddonsLoading: false,
            extraIngredientsError: undefined
        })

        rerender(<AddIngredients />)

        const priceUpdated = screen.getByText('200 ₽')
        expect(priceUpdated).toBeInTheDocument()
    })
})
