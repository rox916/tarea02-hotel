import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ isOpen, onClose, type = 'contact' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'premium',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Cerrar el modal después de 3 segundos
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      setFormData({
        name: '',
        email: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: '2',
        roomType: 'premium',
        message: ''
      });
    }, 3000);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
        
        {isSubmitted ? (
          <div className="success-message">
            <div className="success-icon">✅</div>
            <h2>¡Solicitud Enviada!</h2>
            <p>
              {type === 'reservation' 
                ? 'Hemos recibido tu solicitud de reserva. Te contactaremos pronto para confirmar los detalles.'
                : 'Gracias por contactarnos. Responderemos a tu mensaje lo antes posible.'
              }
            </p>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h2>
                {type === 'reservation' ? '🏨 Reservar Habitación' : '📞 Contactar Hotel'}
              </h2>
              <p>
                {type === 'reservation' 
                  ? 'Completa el formulario para solicitar tu reserva'
                  : 'Estamos aquí para ayudarte con cualquier consulta'
                }
              </p>
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nombre Completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+51 1 445-2890"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="guests">Huéspedes</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    <option value="1">1 Huésped</option>
                    <option value="2">2 Huéspedes</option>
                    <option value="3">3 Huéspedes</option>
                    <option value="4">4 Huéspedes</option>
                    <option value="5+">5+ Huéspedes</option>
                  </select>
                </div>
              </div>
              
              {type === 'reservation' && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="checkIn">Fecha de Entrada *</label>
                      <input
                        type="date"
                        id="checkIn"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="checkOut">Fecha de Salida *</label>
                      <input
                        type="date"
                        id="checkOut"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        required
                        min={formData.checkIn || new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="roomType">Tipo de Habitación</label>
                    <select
                      id="roomType"
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                    >
                      <option value="standard">Habitación Estándar - S/ 280/noche</option>
                      <option value="superior">Habitación Superior - S/ 350/noche</option>
                      <option value="premium">Suite Premium - S/ 450/noche</option>
                    </select>
                  </div>
                </>
              )}
              
              <div className="form-group">
                <label htmlFor="message">
                  {type === 'reservation' ? 'Solicitudes Especiales' : 'Mensaje'}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder={
                    type === 'reservation' 
                      ? 'Déjanos saber si tienes alguna solicitud especial...'
                      : 'Escribe tu mensaje aquí...'
                  }
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Enviando...
                  </>
                ) : (
                  <>
                    <span className="btn-icon">
                      {type === 'reservation' ? '🏨' : '📧'}
                    </span>
                    {type === 'reservation' ? 'Solicitar Reserva' : 'Enviar Mensaje'}
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactForm;