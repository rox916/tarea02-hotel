import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const [notification, setNotification] = useState('');
  


  const handleSocialClick = (platform) => {
    setNotification(`Conectando con ${platform}...`);
    setTimeout(() => {
      setNotification('');
    }, 3000);
  };

  return (
    <footer className="footer" id="contacto">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h2>Hotel Elegance</h2>
              <p>Donde el lujo se encuentra con la hospitalidad excepcional</p>
            </div>
            <div className="social-links">
              <a href="#" className="social-link" onClick={() => handleSocialClick('Facebook')}>📘</a>
              <a href="#" className="social-link" onClick={() => handleSocialClick('Instagram')}>📷</a>
              <a href="#" className="social-link" onClick={() => handleSocialClick('Twitter')}>🐦</a>
              <a href="#" className="social-link" onClick={() => handleSocialClick('YouTube')}>📺</a>
            </div>
          </div>
          

          
          <div className="footer-section">
            <h3>Enlaces Rápidos</h3>
            <ul className="footer-links">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/habitaciones">Habitaciones</Link></li>
              <li><Link to="/servicios">Servicios</Link></li>
              <li><Link to="/ofertas">Ofertas Especiales</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Horarios</h3>
            <div className="schedule">
              <div className="schedule-item">
                <span>Recepción:</span>
                <span>24/7</span>
              </div>
              <div className="schedule-item">
                <span>Restaurante:</span>
                <span>06:00 - 23:00</span>
              </div>
              <div className="schedule-item">
                <span>Spa:</span>
                <span>08:00 - 22:00</span>
              </div>
              <div className="schedule-item">
                <span>Gimnasio:</span>
                <span>24/7</span>
              </div>
              <div className="schedule-item">
                <span>Piscina:</span>
                <span>06:00 - 22:00</span>
              </div>
            </div>
          </div>
        </div>
        

        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Hotel Elegance. Todos los derechos reservados.</p>
            <div className="footer-bottom-links">
              <a href="#">Política de Privacidad</a>
              <a href="#">Términos y Condiciones</a>
              <a href="#">Política de Cookies</a>
            </div>
          </div>
        </div>
        
        {notification && (
          <div className="notification">
            <span className="notification-icon">✓</span>
            {notification}
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;