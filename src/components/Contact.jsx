import React, { useState } from 'react';
import ContactForm from './ContactForm';
import './Contact.css';

const Contact = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  const handleOpenForm = () => {
    setIsContactFormOpen(true);
  };

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <div className="contact-header">
          <h2 className="section-title">Contáctanos</h2>
          <p className="section-subtitle">Estamos aquí para hacer tu estancia perfecta</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="contact-details">
                <h3>Dirección</h3>
                <p>Av. José Larco 1301<br />Miraflores<br />Lima 15074, Perú</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div className="contact-details">
                <h3>Teléfono</h3>
                <p>+51 1 445-2890<br />+51 1 445-2891</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>info@hotelelegance.com.pe<br />reservas@hotelelegance.com.pe</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                  <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
              </div>
              <div className="contact-details">
                <h3>Horarios</h3>
                <p>Recepción: 24/7<br />Concierge: 6:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form-section">
            <h3>Envíanos un mensaje</h3>
            <p>¿Tienes alguna pregunta o solicitud especial? Nos encantaría escucharte.</p>
            <button className="btn-contact" onClick={handleOpenForm}>
              <span className="btn-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                </svg>
              </span>
              Abrir Formulario de Contacto
            </button>
          </div>
        </div>
        
        <div className="map-section">
          <h3>Nuestra Ubicación</h3>
          <div className="map-placeholder">
            <div className="map-content">
              <div className="map-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/>
                </svg>
              </div>
              <p>Mapa interactivo próximamente</p>
              <small>Ubicado en el corazón de la ciudad</small>
            </div>
          </div>
        </div>
      </div>
      
      <ContactForm 
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
        type="contact"
      />
    </section>
  );
};

export default Contact;