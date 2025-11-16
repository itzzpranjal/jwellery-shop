import React from 'react'

import A1 from '../assets/avatar1.svg'
import A2 from '../assets/avatar2.svg'
import A3 from '../assets/avatar3.svg'

const people = [
  {name: 'Aarav Patel', text: 'Great service and beautiful pieces!', rating:5, img:A1},
  {name: 'Priya Sharma', text: 'Perfect for my wedding photos.', rating:5, img:A2},
  {name: 'Rohit Singh', text: 'Affordable and well maintained.', rating:4, img:A3},
  {name: 'Sneha Kapoor', text: 'Had a wonderful experience, will rent again!', rating:5, img:A1},
  {name: 'Vikram Rao', text: 'Customer support was very helpful.', rating:5, img:A2},
  {name: 'Isha Mehta', text: 'Loved the variety of pieces available.', rating:5, img:A3}
]

export default function Testimonials(){
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>What Our Customers Say...</h2>
        <div className="test-grid">
          {people.map(p => (
            <div className="test-card" key={p.name}>
              <div className="avatar"><img src={p.img} alt={p.name} style={{width:56,height:56,borderRadius:28}} /></div>
              <div className="test-body">
                <h4>{p.name}</h4>
                <div className="stars">{Array.from({length:p.rating}).map((_,i)=>(<span key={i}>★</span>))}</div>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
