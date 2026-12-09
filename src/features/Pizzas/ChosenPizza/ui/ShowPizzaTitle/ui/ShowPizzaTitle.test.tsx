import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useSizeType } from '../../../lib/hooks/useSizeType'
import { useChosenPizza } from '../../../lib/hooks/useChosenPizza'
import { ShowPizzaTitle } from './ShowPizzaTitle'

jest.mock('../../../lib/hooks/useChosenPizza', () => ({
    useChosenPizza: jest.fn()
}))

jest.mock('../../../lib/hooks/useSizeType', () => ({
    useSizeType: jest.fn()
}))

const mockedUseSizeType = jest.mocked(useSizeType)
const mockedUseChosenPizza = jest.mocked(useChosenPizza)

describe('ShowPizzaTitle', () => {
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
                        id: '10-thin-30',
                        dough: 'thin',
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

        mockedUseSizeType.mockReturnValue({
            pizzaSize: 30,
            pizzaType: 'traditional',
            setPizzaSize: jest.fn(),
            setPizzaType: jest.fn()
        })
    })

    test('render', () => {
        render(<ShowPizzaTitle />)

        const showPizzaTitle = screen.getByTestId('show-pizza-title')
        const pizzaTitle = screen.getByRole('heading', {
            name: 'Двойной цыпленок'
        })
        expect(showPizzaTitle).toBeInTheDocument()
        expect(pizzaTitle).toBeInTheDocument()
    })

    test('show calories card when button is clicked', async () => {
        const user = userEvent.setup()

        render(<ShowPizzaTitle />)

        const buttonCalories = screen.getByRole('button')
        expect(buttonCalories).toBeInTheDocument()
        expect(buttonCalories).toHaveAttribute('data-active', 'false')

        await user.click(buttonCalories)

        const caloriesCard = screen.getByTestId('calories-card')
        expect(buttonCalories).toHaveAttribute('data-active', 'true')
        expect(caloriesCard).toBeInTheDocument()
    })
})
