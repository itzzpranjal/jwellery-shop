import React from 'react'

export default function Header({onNavigate = ()=>{}}){
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <div className="logo">💍</div>
          <div>
            <h1>RentalJwellery</h1>
            <small>Wear elegance for a while</small>
          </div>
        </div>
        <nav className="nav">
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('home')}}>Home</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('products')}}>Jwellery</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate('bookings')}}>Bookings</a>
          <a href="#features" onClick={(e)=>{e.preventDefault(); onNavigate('home')}}>Features</a>
          <a href="#testimonials" onClick={(e)=>{e.preventDefault(); onNavigate('home')}}>Testimonials</a>
          <a href="#contact" className="cta" onClick={(e)=>{e.preventDefault(); onNavigate('home')}}>Explore Now</a>
        </nav>
      </div>
    </header>
  )
}
