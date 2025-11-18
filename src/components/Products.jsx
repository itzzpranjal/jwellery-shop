import React from 'react'
import JewelOne from '../assets/OIP (1).jpg'
import JewelTwo from '../assets/OIP (2).jpg'
import JewelThree from '../assets/OIP (3).jpg'

const items = [
  {id:1,name:'Kundan Necklace',price:1200,desc:'Traditional kundan necklace, gold plated.',image:JewelOne},
  {id:2,name:'Polki Set',price:1500,desc:'Polki ring and earrings set.',image:JewelTwo},
  {id:3,name:'Pearl Bracelet',price:600,desc:'Classy pearl bracelet for events.',image:JewelThree},
  {id:4,name:'Gold Ring',price:400,desc:'Elegant gold ring with kundan.',image:JewelOne}
]

export default function Products({onBook}){
  return (
    <section className="products container">
      <h2>Jwellery</h2>
      <div className="product-grid">
        {items.map(it=> (
          <div className="product-card" key={it.id}>
            <img src={it.image} alt={it.name} className="product-image" />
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
