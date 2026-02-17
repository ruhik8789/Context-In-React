import React from 'react'
import { useCart } from '../context/CartContext'

const Navbar = () => {

  const { cart } = useCart();

  return (
    <div style={{ padding: "10px", background: "#eee"}}>
      <h2>Cart Items: {cart.length}</h2>
    </div>
  )
}

export default Navbar
