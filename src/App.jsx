import React, {useState} from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import Products from './components/Products'
import Booking from './components/Booking'
import BookingsList from './components/BookingsList'

export default function App(){
  const [page, setPage] = useState('home')
  const [bookingItem, setBookingItem] = useState(null)
  const [confirmation, setConfirmation] = useState(null)

  function onNavigate(p){
    setConfirmation(null)
    setBookingItem(null)
    setPage(p)
  }

  function handleBook(item){
    setBookingItem(item)
    setPage('booking')
  }

  function bookingDone(result){
    if(result) setConfirmation(result)
    setBookingItem(null)
    setPage('products')
  }

  return (
    <div className="site-root">
      <Header onNavigate={onNavigate} />
      <main>
        {page === 'home' && (
          <>
            <Hero />
            <Features />
            <Testimonials />
          </>
        )}

        {page === 'products' && (
          <Products onBook={handleBook} />
        )}

        {page === 'bookings' && (
          <BookingsList />
        )}

        {page === 'booking' && bookingItem && (
          <Booking item={bookingItem} onDone={bookingDone} />
        )}

        {confirmation && (
          <div className="container confirmation">
            <h3>Booking Confirmed</h3>
            <p>Thank you {confirmation.name}, your booking for {confirmation.item.name} on {confirmation.date} is confirmed.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
