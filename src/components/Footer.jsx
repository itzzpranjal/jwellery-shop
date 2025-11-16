import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-inner">
        <div>
          <h3>RentalJwellery</h3>
          <p>Copyright © {new Date().getFullYear()} RentalJwellery. All rights reserved.</p>
        </div>
        <div>
          <p>Contact us: hello@rentaljwellery.example</p>
          <p>Phone: +1 555 123 4567</p>
        </div>
      </div>
    </footer>
  )
}
