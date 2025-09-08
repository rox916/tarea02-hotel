import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';
import ContactForm from './ContactForm';

const Hero = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  
  const navigate = useNavigate();

  const handleReservation = () => {
    setIsContactFormOpen(true);
  };

  const handleViewRooms = () => {
    navigate('/habitaciones');
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Bienvenido a Hotel Elegance</h1>
        <p className="hero-subtitle">Experimenta el lujo y la comodidad en el corazón de la ciudad</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleReservation}>
            <span className="btn-icon">📞</span>
            Reservar Ahora
          </button>
          <button className="btn-secondary" onClick={handleViewRooms}>
            <span className="btn-icon">🏨</span>
            Ver Habitaciones
          </button>
        </div>
      </div>
      <div className="hero-features">
        <div className="feature">
          <span className="feature-icon">⭐</span>
          <span className="feature-text">5 Estrellas</span>
        </div>
        <div className="feature">
          <span className="feature-icon">🏊</span>
          <span className="feature-text">Spa & Piscina</span>
        </div>
        <div className="feature">
          <span className="feature-icon">🍽️</span>
          <span className="feature-text">Restaurante Gourmet</span>
        </div>
      </div>
      
      <ContactForm 
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
        type="reservation"
      />
    </section>
  );
};

export default Hero;