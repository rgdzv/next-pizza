import { render, screen } from '@testing-library/react'
import { NoContent } from './NoContent'

describe('NoContent', () => {
    const name = 'Ничего не найдено'
    const message = 'Попробуйте изменить запрос'
    const src = '/empty-state.png'

    test('render', () => {
        render(<NoContent name={name} message={message} imgSrc={src} />)

        const noContent = screen.getByTestId('no-content')
        expect(noContent).toBeInTheDocument()
    })

    test('render proper props', () => {
        render(<NoContent name={name} message={message} imgSrc={src} />)

        const nameRendered = screen.getByText('Ничего не найдено')
        const messageRendered = screen.getByText('Попробуйте изменить запрос')
        const image: HTMLImageElement = screen.getByRole('img')

        expect(nameRendered).toBeInTheDocument()
        expect(messageRendered).toBeInTheDocument()
        expect(image).toBeInTheDocument()
        expect(image).toHaveAttribute('src')
        expect(image.src).toContain('empty-state.png')
    })

    test('component renders link', () => {
        render(<NoContent name={name} message={message} imgSrc={src} />)

        const link = screen.getByRole('link', { name: /на главную/i })
        expect(link).toHaveAttribute('href', '/')
    })
})
