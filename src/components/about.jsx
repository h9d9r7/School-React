import React from 'react'

export default function About() {
  const categories = [
    { title: 'History', text: 'Founded in 1990, community-centered learning.' },
    { title: 'Mission', text: 'To educate curious, responsible citizens.' },
    { title: 'Facilities', text: 'Library, science labs, sports hall, art studio.' },
    { title: 'Staff', text: 'Experienced teachers and support staff.' },
    { title: 'Extra Programs', text: 'After-school clubs, summer programs, tutoring.' },
  ]

  return (
    <section>
      <h1>About the School</h1>
      <div className="grid">
        {categories.map((c, i) => (
          <article key={i} className="card">
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}