'use client'
import { Filters } from 'widgets/Filters'
import { HeaderContainer } from '../containers/HeaderContainer'
import { PizzasContainer } from '../containers/PizzasContainer'
import styles from './Home.module.scss'
import type { FC } from 'react'

const Home: FC = () => {
    return (
        <div className={styles.home} data-testid='home'>
            <HeaderContainer />
            <Filters />
            <PizzasContainer />
        </div>
    )
}

export default Home
