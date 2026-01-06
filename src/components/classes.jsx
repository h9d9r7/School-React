import React, { useMemo, useState } from 'react'
import { useCart } from './CartContext'

const sampleClasses = [
  { id: 'c1', name: 'Painting', days: ['Mon'], time: '15:00-17:00', grades: '3-6', type: 'Art', desc: 'Explore color and form.', price: 50 },
  { id: 'c2', name: 'Soccer', days: ['Tue','Thu'], time: '16:00-17:30', grades: '4-8', type: 'Sports', desc: 'Team training and play.', price: 40 },
  { id: 'c3', name: 'Coding Club', days: ['Wed'], time: '15:30-17:00', grades: '6-9', type: 'Computers', desc: 'Intro to programming.', price: 60 },
  { id: 'c4', name: 'Drama', days: ['Fri'], time: '14:00-15:30', grades: '5-9', type: 'Art', desc: 'Acting and stagecraft.', price: 45 },
]

const DAYS = ['Mon','Tue','Wed','Thu','Fri']

export default function Classes() {
  const { addItem } = useCart()
  const [filters, setFilters] = useState({ day: '', grade: '', type: '' })

  const types = useMemo(() => Array.from(new Set(sampleClasses.map(c => c.type))), [])
  const timeSlots = useMemo(() => {
    const slots = new Set()
    sampleClasses.forEach(c => slots.add(c.time))
    return Array.from(slots).sort()
  }, [])

  const filtered = sampleClasses.filter(c =>
    (!filters.day || c.days.includes(filters.day)) &&
    (!filters.type || c.type === filters.type) &&
    (!filters.grade || c.grades.includes(filters.grade))
  )

  function addClass(c) {
    addItem({ id: `class-${c.id}`, type: 'class', name: c.name, price: c.price, meta: { days: c.days, time: c.time } })
  }

  return (
    <section>
      <h1>Classes</h1>

      <div className="filters">
        <label>Day:
          <select value={filters.day} onChange={e => setFilters(f => ({ ...f, day: e.target.value }))}>
            <option value="">All</option>
            {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
        <label>Type:
          <select value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
            <option value="">All</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label>Grade contains:
          <input placeholder="e.g. 6" value={filters.grade} onChange={e => setFilters(f => ({ ...f, grade: e.target.value }))} />
        </label>
      </div>

      <div className="class-grid">
        {filtered.map(c => (
          <div className="card" key={c.id}>
            <h3>{c.name}</h3>
            <p><strong>When:</strong> {c.days.join(', ')} · {c.time}</p>
            <p><strong>Grades:</strong> {c.grades}</p>
            <p>{c.desc}</p>
            <p><strong>Type:</strong> {c.type} · <strong>Price:</strong> {c.price} ₪</p>
            <button onClick={() => addClass(c)}>Add class to cart</button>
          </div>
        ))}
      </div>

      <div className="schedule-section">
        <h2>Weekly Schedule</h2>
        <div className="schedule-container">
          <table className="schedule">
            <thead>
              <tr>
                <th>Time / Day</th>
                {DAYS.map(d => <th key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map(slot => (
                <tr key={slot}>
                  <td className="time-slot"><strong>{slot}</strong></td>
                  {DAYS.map(day => {
                    const cls = sampleClasses.find(c => c.days.includes(day) && c.time === slot)
                    return (
                      <td key={day} className={cls ? `schedule-cell active-${cls.type.toLowerCase().replace(' ', '-')}` : 'schedule-cell empty'}>
                        {cls && (
                          <div className="class-info">
                            <div className="class-name">{cls.name}</div>
                            <div className="class-grade">Gr. {cls.grades}</div>
                            <div className="class-type">{cls.type}</div>
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}