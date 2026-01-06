import React from 'react'
import { useCart } from './CartContext'

export default function Navbar({ onNavigate, current }) {
  const { items } = useCart()
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <header className="nav">
      <div className="brand" onClick={() => onNavigate('about')}>My School</div>
      <nav>
        <button className={current==='about'? 'active':''} onClick={() => onNavigate('about')}>About the school</button>
        <button className={current==='bookstore'? 'active':''} onClick={() => onNavigate('bookstore')}>School bookstore</button>
        <button className={current==='classes'? 'active':''} onClick={() => onNavigate('classes')}>Classes</button>
        <button className={current==='contact'? 'active':''} onClick={() => onNavigate('contact')}>Contact us</button>
        <button className={current==='cart'? 'active':''} onClick={() => onNavigate('cart')}>My shopping cart ({count})</button>
      </nav>
    </header>
  )
}