import React, { useState, useEffect } from 'react';
import './PropertyList.css';
import { fetchProperties } from '../api/propertiesApi';
import { useNavigate } from 'react-router-dom';

function PropertyList() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ name: '', address: '', minPrice: '', maxPrice: '' });
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    const data = await fetchProperties(filters);
    setProperties(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [filters]);

  return (
    <div className="property-list-container">
      <h2>Million Luxury - Prueba Técnica</h2>
      <form className="filters" onSubmit={e => e.preventDefault()}>
        <input
          type="text"
          placeholder="Nombre"
          value={filters.name}
          onChange={e => setFilters({ ...filters, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Dirección"
          value={filters.address}
          onChange={e => setFilters({ ...filters, address: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio mínimo"
          value={filters.minPrice}
          onChange={e => setFilters({ ...filters, minPrice: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio máximo"
          value={filters.maxPrice}
          onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
        />
      </form>
      <div className="properties">
        {loading ? (
          <p>Cargando propiedades...</p>
        ) : properties.length === 0 ? (
          <p>No se encontraron propiedades.</p>
        ) : (
          properties.map((prop) => (
            <div
              className="property-card"
              key={prop.idOwner || prop.id}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/property/${prop.idOwner || prop.id}`, { state: { property: prop } })}
            >
              <img src={prop.imageUrl || prop.image} alt={prop.name} />
              <div className="property-info">
                <h3>{prop.name}</h3>
                <p>{prop.address}</p>
                <p className="price">${prop.price.toLocaleString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PropertyList;
