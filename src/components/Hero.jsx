import React from 'react'
import Jewel from '../assets/jewel1.svg'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-visual">
          <img src={Jewel} alt="jewel" style={{maxWidth:420,width:'100%'}} />
        </div>
        <div className="hero-copy">
          <h2>Rent Beautiful Jewellery with Ease and Convenience</h2>
          <p>Explore a curated collection of necklaces, rings, and bracelets for events, photoshoots, and special occasions. Affordable short-term rentals so you can shine without buying.</p>
          <div className="hero-cta">
            <button className="btn primary">Explore Now</button>
            <button className="btn ghost">How it works</button>
          </div>
        </div>
      </div>
    </section>
  )
}
