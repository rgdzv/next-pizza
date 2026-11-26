'use client'
import { Header } from 'widgets/Header'
import { Basket } from 'widgets/Basket'
import { useDialog } from 'shared/ui'

import type { FC } from 'react'

export const HeaderContainer: FC = () => {
    const { openDialog, closeDialog, dialogRef, onBackdropClick } = useDialog()

    return (
        <>
            <Header openDialog={openDialog} />
            <Basket
                dialogRef={dialogRef}
                closeDialog={closeDialog}
                onBackdropClick={onBackdropClick}
            />
        </>
    )
}
