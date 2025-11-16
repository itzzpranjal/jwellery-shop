import React, {useState} from 'react'

export default function Booking({item, onDone}){
  const [name,setName] = useState('')
  const [phone,setPhone] = useState('')
  const [date,setDate] = useState('')

  if(!item) return (
    <div className="container">
      <p>No item selected for booking.</p>
    </div>
  )

  function submit(e){
    e.preventDefault()
    const bookings = JSON.parse(localStorage.getItem('bookings')||'[]')
    const b = {id:Date.now(), item, name, phone, date}
    bookings.push(b)
    localStorage.setItem('bookings', JSON.stringify(bookings))
    if(onDone) onDone(b)
  }

  return (
    <div className="booking container">
      <h3>Booking: {item.name}</h3>
      <form onSubmit={submit} className="booking-form">
        <label>Full name
          <input required value={name} onChange={e=>setName(e.target.value)} />
        </label>
        <label>Phone
          <input required value={phone} onChange={e=>setPhone(e.target.value)} />
        </label>
        <label>Pick-up date
          <input required type="date" value={date} onChange={e=>setDate(e.target.value)} />
        </label>
        <div style={{marginTop:12}}>
          <button className="btn primary" type="submit">Confirm Booking</button>
          <button type="button" className="btn ghost" onClick={()=>onDone(null)} style={{marginLeft:8}}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
