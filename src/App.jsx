import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import Booking from './Components/Booking'
import AllBooking from './Pages/AllBooking'

function App() {
  const [count, setCount] = useState(0)
  const [showBooking, setShowBooking] = useState(false)

  return (
    <>
      <Header />

      {showBooking && <Booking setShowBooking={setShowBooking}/>}
      <Routes>
        <Route path='/' element={<HomePage  setShowBooking={setShowBooking}/>} />
        <Route path='/allbookings' element={<AllBooking setShowBooking={setShowBooking}/>}/>
      </Routes>
      <Footer />
    </>
  )
}

export default App
