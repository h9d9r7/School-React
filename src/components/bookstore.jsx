import React, { useState } from 'react'
import { useCart } from './CartContext'

const sampleBooks = [
  { id: 'b1', name: 'Math Grade 6', subject: 'Math', price: 25.0, group: 'Grade 6' },
  { id: 'b2', name: 'Intro to Biology', subject: 'Biology', price: 30.0, group: 'Grade 8' },
  { id: 'b3', name: 'English Reader', subject: 'English', price: 18.0, group: 'Grade 5' },
  { id: 'b4', name: 'Art Basics', subject: 'Art', price: 22.0, group: 'All Grades' },
]

export default function Bookstore() {
  const { addItem } = useCart()
  const [mode, setMode] = useState({}) // rental/sale per book id

  function handleAdd(book) {
    const chosen = mode[book.id] || 'sale'
    const price = chosen === 'rental' ? (book.price * 0.3) : book.price
    addItem({ id: `${book.id}-${chosen}`, type: 'book', name: `${book.name} (${chosen})`, price, meta: { subject: book.subject } })
  }

  return (
    <section>
      <h1>School Bookstore</h1>
      <table className="book-table">
        <thead>
          <tr><th>Name</th><th>Subject</th><th>Group</th><th>Price</th><th>Sale/Rental</th><th></th></tr>
        </thead>
        <tbody>
          {sampleBooks.map(book => (
            <tr key={book.id}>
              <td>{book.name}</td>
              <td>{book.subject}</td>
              <td>{book.group}</td>
              <td>{book.price.toFixed(2)} ₪</td>
              <td>
                <select value={mode[book.id]||'sale'} onChange={e => setMode(s => ({ ...s, [book.id]: e.target.value }))}>
                  <option value="sale">Sale</option>
                  <option value="rental">Rental</option>
                </select>
              </td>
              <td><button onClick={() => handleAdd(book)}>Add to cart</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}