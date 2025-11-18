import React from 'react'
import JewelAltOne from '../assets/OIP (1).jpg'
import JewelAltTwo from '../assets/OIP (2).jpg'
import JewelAltThree from '../assets/OIP (3).jpg'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-visual">
          <div className="hero-gallery">
            <img src={JewelAltOne} alt="Gold plated kundan necklace" />
            <img src={JewelAltTwo} alt="Pearl and kundan choker" />
            <img src={JewelAltThree} alt="Bridal jewellery showcase" />
            <img src={JewelAltOne} alt="Layered kundan bangles" />
          </div>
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
