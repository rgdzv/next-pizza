import { render, screen } from '@testing-library/react'
import { BasketPizzaStoreProvider } from 'features/Pizzas/BasketPizzas'
import { PizzasStoreProvider } from 'features/Pizzas/AllPizzas'
import { Header } from './Header'

describe('Header', () => {
    const openDialog = jest.fn()

    test('render', () => {
        render(
            <PizzasStoreProvider>
                <BasketPizzaStoreProvider>
                    <Header openDialog={openDialog} />
                </BasketPizzaStoreProvider>
            </PizzasStoreProvider>
        )

        const header = screen.getByTestId('header')
        expect(header).toBeInTheDocument()
    })
})
