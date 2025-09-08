import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Rooms.css';
import ContactForm from './ContactForm';

const Rooms = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const navigate = useNavigate();

  const handleReservation = () => {
    setIsContactFormOpen(true);
  };

  const handleViewDetails = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (room) {
      setSelectedRoom(room);
      setCurrentImageIndex(0);
    }
  };

  const nextImage = () => {
    if (selectedRoom && selectedRoom.gallery) {
      setCurrentImageIndex((prev) => 
        prev === selectedRoom.gallery.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedRoom && selectedRoom.gallery) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedRoom.gallery.length - 1 : prev - 1
      );
    }
  };

  const rooms = [
    {
      id: 1,
      name: 'Suite Presidencial',
      price: 'S/ 1,200',
      features: ['120m²', 'Vista panorámica', 'Jacuzzi privado', 'Balcón privado', 'Minibar premium', 'Servicio 24h'],
      image: 'https://www.hotsson.com/HSAdmin/habitacion/images/recortes/Cc_IMGhabitacion_SuitePresidencial_1432.jpg',
      description: 'La suite más exclusiva del hotel con vistas espectaculares de la ciudad y amenidades de lujo.',
      gallery: [
        'https://www.hotsson.com/HSAdmin/habitacion/images/recortes/Cc_IMGhabitacion_SuitePresidencial_1432.jpg',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 2,
      name: 'Suite Ejecutiva',
      price: 'S/ 750',
      features: ['80m²', 'Sala de estar', 'Minibar premium', 'Escritorio ejecutivo', 'WiFi premium', 'Cafetera Nespresso'],
      image:'https://www.ejecutivoexpress.com.mx/img/habitaciones/ejecutiva/lg/king2.jpg',
      description: 'Perfecta para viajeros de negocios con espacios amplios y amenidades ejecutivas.',
      gallery: [
        'https://www.ejecutivoexpress.com.mx/img/habitaciones/ejecutiva/lg/king2.jpg',
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 3,
      name: 'Habitación Premium',
      price: 'S/ 480',
      features: ['45m²', 'Balcón con vista', 'Cama king size', 'Baño con ducha lluvia', 'Smart TV 55"', 'Aire acondicionado'],
      image: 'https://www.vibeshoteles.com/wp-content/uploads/2023/10/DELUXE-10.jpg',
      description: 'Habitación elegante con balcón privado y vistas espectaculares de la ciudad.',
      gallery: [
        'https://www.vibeshoteles.com/wp-content/uploads/2023/10/DELUXE-10.jpg',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 4,
      name: 'Habitación Superior',
      price: 'S/ 320',
      features: ['35m²', 'Vista a la ciudad', 'Cama queen size', 'Baño completo', 'Smart TV 43"', 'Escritorio'],
      image: 'https://www.hotelgranpacifico.cl/wordpress/wp-content/uploads/2017/06/hotelgranpacifico-habitacion-superior-web-2.jpg',
      description: 'Habitación cómoda y moderna con todas las amenidades necesarias para una estancia perfecta.',
      gallery: [
        'https://www.hotelgranpacifico.cl/wordpress/wp-content/uploads/2017/06/hotelgranpacifico-habitacion-superior-web-2.jpg',
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1631049035182-249067d7618e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  ];

  return (
    <section className="rooms" id="habitaciones">
      <div className="container">
        <div className="rooms-grid">
          {rooms.map((room, index) => (
            <div 
              key={room.id} 
              className="room-card"
              style={{
                animationDelay: `${index * 0.15}s`
              }}
            >
              <div className="room-image">
                <img src={room.image} alt={room.name} />
                <div className="room-overlay">
                  <button className="btn-view" onClick={() => handleViewDetails(room.id)}>Ver Detalles</button>
                </div>
              </div>
              
              <div className="room-content">
                <div className="room-header">
                  <h3 className="room-name">{room.name}</h3>
                  <div className="room-price">
                    <span className="price">{room.price}</span>
                    <span className="period">/noche</span>
                  </div>
                </div>
                
                <ul className="room-features">
                  {room.features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <span className="feature-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="btn-book" onClick={handleReservation}>Reservar Ahora</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <ContactForm 
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
        type="reservation"
      />
      
      {/* Nuevo Modal de Detalles - Con Galería */}
      {selectedRoom && (
        <div className="new-room-modal">
          <div className="modal-backdrop" onClick={() => setSelectedRoom(null)}></div>
          <div className="modal-container">
            <div className="modal-header-new">
              <h2 className="room-title">{selectedRoom.name}</h2>
              <button className="close-button" onClick={() => setSelectedRoom(null)}>✕</button>
            </div>
            
            <div className="modal-content-new">
              <div className="room-gallery-section">
                <div className="gallery-container">
                  <img 
                    src={selectedRoom.gallery[currentImageIndex]} 
                    alt={`${selectedRoom.name} - Imagen ${currentImageIndex + 1}`} 
                    className="gallery-main-image" 
                  />
                  <button className="gallery-nav prev" onClick={prevImage}>‹</button>
                  <button className="gallery-nav next" onClick={nextImage}>›</button>
                  <div className="gallery-indicators">
                    {selectedRoom.gallery.map((_, index) => (
                      <button 
                        key={index} 
                        className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                        onClick={() => setCurrentImageIndex(index)}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="room-info-section">
                <div className="price-display">
                  <span className="price-amount">{selectedRoom.price}</span>
                  <span className="price-period">por noche</span>
                </div>
                
                <div className="room-description">
                  <p>{selectedRoom.description}</p>
                </div>
                
                <div className="features-list">
                  <h3>Características principales:</h3>
                  <div className="features-grid">
                    {selectedRoom.features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <span className="check-icon">✓</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button className="reserve-button" onClick={handleReservation}>
                  Reservar Ahora
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Rooms;