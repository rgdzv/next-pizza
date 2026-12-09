import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useIngredients } from '../../lib/hooks/useIngredients'
import { useSizeType } from '../../lib/hooks/useSizeType'
import { useChosenPizza } from '../../lib/hooks/useChosenPizza'
import { useBasketPizza } from '../../../BasketPizzas'
import { AddToBasket } from './AddToBasket'

jest.mock('../../lib/hooks/useChosenPizza', () => ({
    useChosenPizza: jest.fn()
}))

jest.mock('../../lib/hooks/useSizeType', () => ({
    useSizeType: jest.fn()
}))

jest.mock('../../lib/hooks/useIngredients', () => ({
    useIngredients: jest.fn()
}))

jest.mock('../../../BasketPizzas/lib/hooks/useBasketPizza', () => ({
    useBasketPizza: jest.fn()
}))

const mockedUseIngredients = jest.mocked(useIngredients)
const mockedUseSizeType = jest.mocked(useSizeType)
const mockedUseChosenPizza = jest.mocked(useChosenPizza)
const mockedUseBasketPizza = jest.mocked(useBasketPizza)

describe('AddToBasket', () => {
    const addPizzaToBasket = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseChosenPizza.mockReturnValue({
            chosenPizza: {
                id: '10',
                slug: 'double-chicken',
                title: 'Двойной цыпленок',
                category: { id: 5, slug: 'chicken', name: 'С курицей' },
                rating: 3,
                description: 'Цыпленок, моцарелла, фирменный соус альфредо',
                imgSrc: 'https://media.dodostatic.net/image/r:584x584/11ee7d614cbe0530b7234b6d7a6e5f8e.png',
                minPrice: 349,
                isAvailable: true,
                ingredients: [
                    { id: 'chicken', name: 'Цыпленок', removable: true },
                    { id: 'mozzarella', name: 'моцарелла', removable: false },
                    {
                        id: 'alfredo-sauce',
                        name: 'фирменный соус альфредо',
                        removable: false
                    }
                ],
                variants: [
                    {
                        id: '10-traditional-30',
                        dough: 'traditional',
                        size: 30,
                        price: 749,
                        img: 'https://media.dodostatic.net/image/r:584x584/0198bf3e48527603ae064ff5994c99f3.png',
                        weight: 430,
                        nutrition: {
                            calories: 248,
                            protein: 12.4,
                            fat: 9.7,
                            carbs: 27.8
                        }
                    }
                ]
            },
            setChosenPizza: jest.fn()
        })

        mockedUseIngredients.mockReturnValue({
            ingredients: [],
            setIngredient: jest.fn(),
            pizzaIngredientPrice: 0
        })

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 30,
            pizzaType: 'traditional',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })

        mockedUseBasketPizza.mockReturnValue({
            pizzasInBasket: [],
            addPizzaToBasket,
            removeAllPizzas: jest.fn(),
            removePizzaFromBasket: jest.fn(),
            totalCount: 0,
            totalPrice: 0
        })
    })

    test('render', () => {
        const handleClose = jest.fn()

        render(<AddToBasket closeDialog={handleClose} />)

        const addToBasket = screen.getByTestId('add-to-basket')
        expect(addToBasket).toBeInTheDocument()
    })

    test('addPizzaToBasket is called when button is clicked', async () => {
        const user = userEvent.setup()
        const handleClose = jest.fn()

        render(<AddToBasket closeDialog={handleClose} />)

        const button = screen.getByRole('button', {
            name: /В корзину за 749/
        })
        expect(button).toBeEnabled()

        await user.click(button)

        expect(addPizzaToBasket).toHaveBeenCalled()
    })
})
