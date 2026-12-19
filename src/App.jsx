import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import NftCards from './components/NftCards'
import Wallets from './components/Wallets'
import Cards from './components/Cards'
import { Card } from '@mui/material'



const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <NftCards />
      <Wallets />
      <Card />
      <Cards />
    </div>

  )
}

export default App
