'use client'
import { Providers } from '../providers'
import type { FC, ReactNode } from 'react'

interface MainLayoutProps {
    children: ReactNode
}

export const MainLayout: FC<MainLayoutProps> = ({ children }) => {
    return <Providers>{children}</Providers>
}
