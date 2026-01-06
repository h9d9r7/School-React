import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // {id, type:'book'|'class', name, price, qty}

  function addItem(item) {
    setItems(prev => {
      const exist = prev.find(i => i.id === item.id && i.type === item.type)
      if (exist) return prev.map(i => i.id === exist.id && i.type === exist.type ? { ...i, qty: i.qty + (item.qty || 1) } : i)
      return [...prev, { ...item, qty: item.qty || 1 }]
    })
  }

  function updateQty(id, type, qty) {
    setItems(prev => prev.map(i => i.id === id && i.type === type ? { ...i, qty: Math.max(0, qty) } : i).filter(i => i.qty > 0))
  }

  function removeItem(id, type) {
    setItems(prev => prev.filter(i => !(i.id === id && i.type === type)))
  }

  function clear() { setItems([]) }

  const total = items.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clear, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}