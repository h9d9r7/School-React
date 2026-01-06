import React, { useState } from 'react'
import Navbar from './components/navbar'
import About from './components/about'
import Bookstore from './components/bookstore'
import Classes from './components/classes'
import Contact from './components/contact'
import ShoppingCart from './components/shoppingCart'
import { CartProvider } from './components/CartContext'

export default function App() {
  const [page, setPage] = useState('about')

  return (
    <CartProvider>
      <div className="app">
        <Navbar onNavigate={setPage} current={page} />
        <main className="container">
          {page === 'about' && <About />}
          {page === 'bookstore' && <Bookstore />}
          {page === 'classes' && <Classes />}
          {page === 'contact' && <Contact />}
          {page === 'cart' && <ShoppingCart />}
        </main>
      </div>
    </CartProvider>
  )
}