import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import ContactForm from './ContactForm';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const location = useLocation();

  const handleReservation = () => {
    setIsContactFormOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="logo">
          <h1>Hotel Elegance</h1>
          <span className="logo-subtitle">★★★★★</span>
        </Link>
        
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <ul>
            <li><Link to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Inicio</Link></li>
            <li><Link to="/habitaciones" className={location.pathname === '/habitaciones' ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Habitaciones</Link></li>
            <li><Link to="/servicios" className={location.pathname === '/servicios' ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Servicios</Link></li>
            <li><Link to="/contacto" className={location.pathname === '/contacto' ? 'nav-link active' : 'nav-link'} onClick={() => setIsMobileMenuOpen(false)}>Contacto</Link></li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <button className="btn-reservar" onClick={handleReservation}>
            <span className="btn-icon">📞</span>
            Reservar Ahora
          </button>
          
          <button 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
      
      <ContactForm 
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
        type="reservation"
      />
    </header>
  );
};

export default Header;