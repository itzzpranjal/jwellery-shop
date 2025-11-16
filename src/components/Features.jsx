import React from 'react'

const items = [
  {title: '24/7 Support', desc: 'Our team is available around the clock to assist you.'},
  {title: 'Easy Booking', desc: 'Reserve jewellery online in just a few clicks.'},
  {title: 'Quality Assurance', desc: 'All items are professionally cleaned and checked.'}
]

export default function Features(){
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="features-grid">
          {items.map((it)=> (
            <div className="feature-card" key={it.title}>
              <div className="icon">✨</div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
