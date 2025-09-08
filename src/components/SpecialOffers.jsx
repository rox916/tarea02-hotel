import React from 'react';
import './SpecialOffers.css';

function SpecialOffers() {
  const offers = [
    {
      title: "Escapada Romántica",
      description: "Paquete especial para parejas con cena romántica, spa y champagne de cortesía.",
      price: "$299",
      duration: "2 noches",
      features: ["Cena romántica", "Sesión de spa", "Champagne", "Desayuno incluido"]
    },
    {
      title: "Familia Feliz",
      description: "Oferta perfecta para familias con actividades para niños y descuentos especiales.",
      price: "$199",
      duration: "3 noches",
      features: ["Actividades para niños", "Descuento 20%", "Desayuno buffet", "Acceso a piscina"]
    },
    {
      title: "Relax Total",
      description: "Paquete de bienestar con acceso completo al spa y tratamientos relajantes.",
      price: "$399",
      duration: "4 noches",
      features: ["Spa completo", "Masajes", "Yoga matutino", "Comidas saludables"]
    }
  ];

  return (
    <div className="special-offers">
      <div className="container">
        <h1>Ofertas Especiales</h1>
        <p>Descubre nuestras promociones exclusivas y vive una experiencia inolvidable.</p>
        
        <div className="offers-grid">
          {offers.map((offer, index) => (
            <div key={index} className="offer-card">
              <div className="offer-header">
                <h3>{offer.title}</h3>
                <div className="offer-price">
                  <span className="price">{offer.price}</span>
                  <span className="duration">por {offer.duration}</span>
                </div>
              </div>
              
              <p className="offer-description">{offer.description}</p>
              
              <ul className="offer-features">
                {offer.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              
              <button className="btn-reserve">Reservar Ahora</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SpecialOffers;