import React from 'react'
import { useCart } from './CartContext'

export default function ShoppingCart() {
  const { items, updateQty, removeItem, total, clear } = useCart()

  function checkout() {
    alert(`Proceeding to payment. Total: ${total.toFixed(2)} ₪\n(Checkout simulated)`)
    clear()
  }

  return (
    <section>
      <h1>Shopping Cart</h1>
      {items.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <table className="cart">
            <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id}>
                  <td>{it.name}</td>
                  <td>{it.price.toFixed(2)} ₪</td>
                  <td>
                    <input type="number" min="1" value={it.qty} onChange={e => updateQty(it.id, it.type, parseInt(e.target.value||0))}/>
                  </td>
                  <td>{(it.price * it.qty).toFixed(2)} ₪</td>
                  <td><button onClick={() => removeItem(it.id, it.type)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <strong>Total: {total.toFixed(2)} ₪</strong>
            <div>
              <button onClick={checkout}>Proceed to payment</button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}