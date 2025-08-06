import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import './PropertyList.css';

function PropertyDetails() {
  const { id } = useParams();
  const location = useLocation();
  const property = location.state?.property;

  if (!property) {
    return <div className="property-list-container"><p>No se encontró la propiedad.</p></div>;
  }

  return (
    <div className="property-list-container">
      <h2>Million Luxury - Prueba Técnica</h2>
      <h4>Detalle de Propiedad - {property.name}</h4>
      <div className="property-details-card">
        <div className="property-details-image">
          <img src={property.imageUrl || property.image} alt={property.name} />
        </div>
        <div className="property-details-info">
          <h3>Nombre: {property.name}</h3>
          <p><strong>Dirección:</strong> {property.address}</p>
          <p className="price"><strong>Precio:</strong> ${property.price.toLocaleString()}</p>
          {/* Puedes agregar más detalles aquí si la API los provee */}
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;
