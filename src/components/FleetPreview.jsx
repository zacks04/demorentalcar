import React from 'react';
import { Link } from 'react-router-dom';

const FleetPreview = () => {
  const cars = [
    {
      id: 1,
      name: 'Honda Brio',
      year: '2019',
      price: '350.000',
      seats: '4-Seater',
      transmission: 'Automatic',
      image: '/briosatya.png',
      tag: 'Terlaris'
    },
    {
      id: 2,
      name: 'Avanza Veloz',
      year: '2017',
      price: '350.000',
      seats: '6-Seater',
      transmission: 'Manual',
      image: '/avanzaveloz.png',
      tag: 'Keluarga'
    },
    {
      id: 3,
      name: 'Xpander',
      year: '2022',
      price: '400.000',
      seats: '6-Seater',
      transmission: 'Manual',
      image: '/xpander.png',
      tag: 'Nyaman'
    },
    {
      id: 4,
      name: 'Innova Reborn',
      year: '2021',
      price: '650.000',
      seats: '6-Seater',
      transmission: 'Manual',
      image: '/inovareborn.png',
      tag: 'Premium'
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false
        }
      }
    ]
  };

  return (
    <section className="section bg-white" id="armada">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Armada Pilihan Kami</h2>
          <p className="section-subtitle">Unit Bersih, Terawat, Nyaman untuk Berbagai Kebutuhan</p>
        </div>

        <div className="custom-slider-wrapper">
            {cars.map((car) => (
              <div key={car.id} className="custom-slide-item">
                <div className="car-card">
                  <div className="car-img-wrapper">
                    <span className="car-tag">{car.tag}</span>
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
                        Rp {car.price} <span className="price-unit">/hari</span>
                      </div>
                    </div>
                    <div className="car-actions">
                      <Link to={`/armada/${car.id}`} className="btn btn-primary w-full">
                        Lihat Detail
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/armada" className="btn btn-outline-primary">
            Lihat Semua Armada &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FleetPreview;
