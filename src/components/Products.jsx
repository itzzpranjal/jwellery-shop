import React from 'react'
import Jewel from '../assets/jewel1.svg'

const items = [
  {id:1,name:'Kundan Necklace',price:1200,desc:'Traditional kundan necklace, gold plated.'},
  {id:2,name:'Polki Set',price:1500,desc:'Polki ring and earrings set.'},
  {id:3,name:'Pearl Bracelet',price:600,desc:'Classy pearl bracelet for events.'},
  {id:4,name:'Gold Ring',price:400,desc:'Elegant gold ring with kundan.'}
]

export default function Products({onBook}){
  return (
    <section className="products container">
      <h2>Jwellery</h2>
      <div className="product-grid">
        {items.map(it=> (
          <div className="product-card" key={it.id}>
            <img src={Jewel} alt={it.name} style={{width:'100%',borderRadius:8}} />
            <h4>{it.name}</h4>
            <p className="muted">{it.desc}</p>
            <div className="product-footer">
              <strong>₹{it.price}</strong>
              <button className="btn primary" onClick={()=>onBook(it)}>Book</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
