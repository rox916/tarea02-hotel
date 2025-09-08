import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Services.css';
import ContactForm from './ContactForm';

const Services = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  
  const navigate = useNavigate();

  const handleContactUs = () => {
    setIsContactFormOpen(true);
  };

  const services = [
    {
      icon: '🏊‍♂️',
      title: 'Piscina Infinity',
      description: 'Disfruta de nuestra espectacular piscina infinity con vista panorámica de la ciudad.'
    },
    {
      icon: '🧘‍♀️',
      title: 'Spa & Wellness',
      description: 'Centro de bienestar completo con tratamientos de relajación y terapias rejuvenecedoras.'
    },
    {
      icon: '🍽️',
      title: 'Restaurante Gourmet',
      description: 'Experiencia culinaria excepcional con chef internacional y cocina de autor.'
    },
    {
      icon: '🏋️‍♂️',
      title: 'Gimnasio Premium',
      description: 'Equipamiento de última generación disponible las 24 horas del día.'
    },
    {
      icon: '🚗',
      title: 'Servicio de Valet',
      description: 'Servicio de aparcacoches y transporte exclusivo para nuestros huéspedes.'
    },
    {
      icon: '📞',
      title: 'Concierge 24/7',
      description: 'Asistencia personalizada las 24 horas para hacer tu estancia perfecta.'
    }
  ];

  return (
    <section className="services" id="servicios">
      <div className="container">
        <div className="section-header">
          <h2>Nuestros Servicios</h2>
          <p>Disfruta de amenidades de clase mundial diseñadas para tu comodidad y bienestar. Cada servicio está cuidadosamente diseñado para ofrecerte una experiencia inolvidable.</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <h3>¿Necesitas algo más?</h3>
          <p>Nuestro equipo está disponible para atender cualquier solicitud especial</p>
          <button className="btn-contact" onClick={handleContactUs}>Contactar Concierge</button>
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

export default Services;