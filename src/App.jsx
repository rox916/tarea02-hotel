import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Rooms from './components/Rooms'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SpecialOffers from './components/SpecialOffers'

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/servicios" element={<Services />} />
          <Route path="/habitaciones" element={<Rooms />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/ofertas" element={<SpecialOffers />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
