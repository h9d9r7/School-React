import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function send() {
    // simulate sending
    alert(`Simulated send to school:\nFrom: ${form.name} <${form.email}>\nMessage: ${form.message}`)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section>
      <h1>Contact Us</h1>
      <p>School phone: 03-555-1234</p>
      <p>Address: 123 Education St.</p>
      <div className="contact-form">
        <input placeholder="Your name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}/>
        <input placeholder="Your email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}/>
        <textarea placeholder="Message" value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}/>
        <button onClick={send}>Send Email (simulate)</button>
      </div>
    </section>
  )
}