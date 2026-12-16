import { render, screen } from '@testing-library/react'
import { useBasketPizza } from 'features/Pizzas/BasketPizzas'
import { useDialog } from 'shared/ui'
import { Basket } from './Basket'
import type { BasketPizza } from 'entities/BasketPizzaCard'

jest.mock('../../../../features/Pizzas/BasketPizzas', () => ({
    useBasketPizza: jest.fn(),
    getBasketPizzaKey: jest.fn((pizza: BasketPizza) => pizza.id)
}))

const mockedUseBasketPizza = jest.mocked(useBasketPizza)

describe('Basket', () => {
    beforeEach(() => {
        jest.clearAllMocks()

        mockedUseBasketPizza.mockReturnValue({
            pizzasInBasket: [
                {
                    id: '10',
                    imgSrc: 'https://media.dodostatic.net/image/r:584x584/11ee7d614cbe0530b7234b6d7a6e5f8e.png',
                    title: 'Двойной цыпленок',
                    size: 30,
                    type: 'traditional',
                    price: 749,
                    weight: 300,
                    count: 1,
                    totalPriceForCount: 749,
                    ingredients: []
                }
            ],
            addPizzaToBasket: jest.fn(),
            removePizzaFromBasket: jest.fn(),
            removeAllPizzas: jest.fn(),
            totalCount: 1,
            totalPrice: 749
        })
    })

    test('render basket with 1 element inside', () => {
        const WrapperComponent = () => {
            const { openDialog, closeDialog, dialogRef, onBackdropClick } =
                useDialog()

            return (
                <>
                    <button onClick={openDialog}>Open</button>
                    <button onClick={closeDialog}>Close</button>
                    <Basket
                        dialogRef={dialogRef}
                        closeDialog={closeDialog}
                        onBackdropClick={onBackdropClick}
                    />
                </>
            )
        }

        render(<WrapperComponent />)

        const basket = screen.getByTestId('basket')
        const basketContent = screen.getByTestId('basket-content')
        expect(basket).toBeInTheDocument()
        expect(basketContent).toBeInTheDocument()
    })

    test('render empty basket', () => {
        const WrapperComponent = () => {
            const { openDialog, closeDialog, dialogRef, onBackdropClick } =
                useDialog()

            return (
                <>
                    <button onClick={openDialog}>Open</button>
                    <button onClick={closeDialog}>Close</button>
                    <Basket
                        dialogRef={dialogRef}
                        closeDialog={closeDialog}
                        onBackdropClick={onBackdropClick}
                    />
                </>
            )
        }

        mockedUseBasketPizza.mockReturnValue({
            pizzasInBasket: [],
            addPizzaToBasket: jest.fn(),
            removePizzaFromBasket: jest.fn(),
            removeAllPizzas: jest.fn(),
            totalCount: 1,
            totalPrice: 749
        })

        render(<WrapperComponent />)

        const basket = screen.getByTestId('basket')
        const basketEmpty = screen.getByTestId('basket-empty')
        expect(basket).toBeInTheDocument()
        expect(basketEmpty).toBeInTheDocument()
    })
})
