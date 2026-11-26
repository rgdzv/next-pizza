import { Pizzas } from 'widgets/Pizzas'
import { PizzaModal } from 'widgets/PizzaModal'
import { useResetPizzaConfig } from 'features/Pizzas/ChosenPizza'
import { useDialog } from 'shared/ui'
import type { FC } from 'react'

export const PizzasContainer: FC = () => {
    const { resetPizzaConfig } = useResetPizzaConfig()
    const {
        isDialogOpen,
        openDialog,
        closeDialog,
        dialogRef,
        onBackdropClick
    } = useDialog({
        onClose: resetPizzaConfig
    })

    return (
        <>
            <Pizzas openDialog={openDialog} />
            {isDialogOpen && (
                <PizzaModal
                    dialogRef={dialogRef}
                    closeDialog={closeDialog}
                    onBackdropClick={onBackdropClick}
                />
            )}
        </>
    )
}
