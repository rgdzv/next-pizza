import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useChosenPizza } from '../../../lib/hooks/useChosenPizza'
import { RemoveIngredients } from './RemoveIngredients'

jest.mock('../../../lib/hooks/useChosenPizza', () => ({
    useChosenPizza: jest.fn()
}))

const mockedUseChosenPizza = jest.mocked(useChosenPizza)

describe('RemoveIngredients', () => {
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
    })

    test('render', () => {
        render(<RemoveIngredients />)

        const removeIngredients = screen.getByTestId('remove-ingredients')
        expect(removeIngredients).toBeInTheDocument()
    })

    test('remove ingredient when button is clicked', async () => {
        const user = userEvent.setup()

        render(<RemoveIngredients />)

        const button = screen.getByRole('button', { name: 'Цыпленок' })
        expect(button).not.toHaveAttribute('data-active', 'true')

        await user.click(button)

        expect(button).toHaveAttribute('data-active', 'true')
    })
})
