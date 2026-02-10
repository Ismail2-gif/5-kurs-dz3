import { useState } from 'react'
import './App.css'
import ProductList from './components/product/Product'
import Basket from './components/Basket/basket'


function App() {

  const [basket, setBasket] = useState([])
  const addToBasket = (product) => {
    setBasket([...basket, product])
  }

  return (
    <>
      <h1>Inet baraholka</h1>
      <ProductList addToBasket = {addToBasket}/>
      <Basket basket={basket} />
    </>
  )
}

export default App
