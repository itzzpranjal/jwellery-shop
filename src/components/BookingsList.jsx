import React, {useEffect, useState} from 'react'

export default function BookingsList(){
  const [bookings, setBookings] = useState([])

  useEffect(()=>{
    const list = JSON.parse(localStorage.getItem('bookings')||'[]')
    setBookings(list)
  },[])

  function clearAll(){
    localStorage.removeItem('bookings')
    setBookings([])
  }

  if(bookings.length === 0) return (
    <div className="container">
      <h3>My Bookings</h3>
      <p>No bookings yet. Book a jewellery item and it will appear here.</p>
    </div>
  )

  return (
    <div className="container">
      <h3>My Bookings</h3>
      <div style={{display:'grid',gap:12}}>
        {bookings.map(b => (
          <div key={b.id} style={{padding:12,background:'#fff',borderRadius:8,boxShadow:'0 6px 14px rgba(0,0,0,0.05)'}}>
            <strong>{b.item.name}</strong>
            <div>For: {b.name} • Phone: {b.phone}</div>
            <div>Date: {b.date}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <button className="btn ghost" onClick={clearAll}>Clear all bookings</button>
      </div>
    </div>
  )
}
