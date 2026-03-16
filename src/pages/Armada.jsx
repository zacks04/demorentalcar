import React from 'react';
import { Link } from 'react-router-dom';

// Hardcoded data for demonstration
const carsData = [
  { id: 1, name: 'Agya', year: '2022', price: 350000, seats: '4-Seater', transmission: 'Manual', image: '/agya.png' },
  { id: 2, name: 'Brio Satya', year: '2019', price: 350000, seats: '4-Seater', transmission: 'Automatic', image: '/briosatya.png' },
  { id: 3, name: 'Avanza Veloz', year: '2017', price: 350000, seats: '6-Seater', transmission: 'Manual', image: '/avanzaveloz.png' },
  { id: 4, name: 'All New Avanza', year: '2014', price: 300000, seats: '6-Seater', transmission: 'Automatic', image: '/allnewavanza.png' },
  { id: 5, name: 'Xpander', year: '2022', price: 400000, seats: '6-Seater', transmission: 'Manual', image: '/xpander.png' },
  { id: 6, name: 'Innova Reborn', year: '2021', price: 650000, seats: '6-Seater', transmission: 'Manual', image: '/inovareborn.png' }
];

const Armada = () => {
  return (
    <>
      <div className="page-header" style={{ background: 'var(--primary)', color: 'white', padding: '4rem 0 2rem' }}>
        <div className="container text-center">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Armada Kami</h1>
          <p className="hero-subtitle">Pilih kendaraan yang paling tepat untuk perjalanan Anda di Purwokerto.</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          {/* Grid */}
          <div className="car-grid">
            {carsData.map(car => (
              <div key={car.id} className="car-card armada-card">
                <div className="car-img-wrapper">
                  <img src={car.image} alt={car.name} className="car-img" loading="lazy" />
                </div>
                <div className="car-content">
                  <div className="car-header">
                    <h3 className="car-name">{car.name} <span className="car-year">{car.year}</span></h3>
                  </div>
                  <ul className="car-specs">
                    <li>{car.seats}</li>
                    <li>{car.transmission}</li>
                  </ul>
                  <div className="car-price-box">
                    <span className="price-label">Mulai dari</span>
                    <div className="price-value">
                      Rp {car.price.toLocaleString('id-ID')} <span className="price-unit">/hari</span>
                    </div>
                  </div>
                  <div className="car-actions">
                    <Link to={`/armada/${car.id}`} className="btn btn-outline-primary w-full" style={{ padding: '0.6rem' }}>
                      Detail
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>
    </>
  );
};

export default Armada;
