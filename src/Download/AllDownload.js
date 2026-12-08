import React from 'react'
import Navbar from '../Home/Navbar'
import Contact from './Contact'
import { CartProvider } from 'react-use-cart'
function AllDownload() {
  return (
    <CartProvider>
        <Navbar/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <Contact/>
    </CartProvider>
  )
}

export default AllDownload