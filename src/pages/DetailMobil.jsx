import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Info, Calendar, Settings, Compass, Users } from 'lucide-react';

// Hardcoded for demo
const carDetails = {
    1: { name: 'Agya', year: '2022', price: 350, seats: '4-Seater', transmission: 'Manual', type: 'City Car', fuel: '14-16 km/l', ac: 'Single Blower', image: '/agya.png' },
    2: { name: 'Brio Satya', year: '2019', price: 350, seats: '4-Seater', transmission: 'Automatic', type: 'City Car', fuel: '15-18 km/l', ac: 'Single Blower', image: '/briosatya.png' },
    3: { name: 'Avanza Veloz', year: '2017', price: 350, seats: '6-Seater', transmission: 'Manual', type: 'MPV', fuel: '10-12 km/l', ac: 'Double Blower', image: '/avanzaveloz.png' },
};

const DetailMobil = () => {
  const { id } = useParams();
  const car = carDetails[id] || carDetails[1]; // Fallback to id 1
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    duration: '1',
    service: 'Lepas Kunci'
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      `Halo Abadi Rent Car, saya mau pesan ${car.name}.`,
      `Nama: ${formData.name}`,
      `Tanggal Mulai: ${formData.startDate}`,
      `Durasi: ${formData.duration} hari`,
      `Layanan: ${formData.service}`
    ].join('\n');
    window.open(`https://wa.me/6281329278882?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      <div className="container" style={{ padding: '2rem 1.5rem', marginTop: '1rem' }}>
        <Link to="/armada" className="text-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
           &larr; Kembali ke Armada
        </Link>
        
        <div className="grid detail-grid">
          {/* Gallery Area */}
          <div className="detail-gallery">
            <div className="main-image-wrapper">
              <img src={car.image} alt={car.name} className="main-image" />
              <div className="car-tag large">{car.type}</div>
            </div>
            {/* Can add small thumbnails here */}
          </div>

          {/* Info Area */}
          <div className="detail-info">
            <h1 className="detail-title">{car.name} <span className="car-year">{car.year}</span></h1>
            
            <div className="specs-grid mt-4 mb-8">
              <div className="spec-item">
                <Users size={20} className="text-secondary" />
                <span>{car.seats}</span>
              </div>
              <div className="spec-item">
                <Settings size={20} className="text-secondary" />
                <span>{car.transmission}</span>
              </div>
              <div className="spec-item">
                <Compass size={20} className="text-secondary" />
                <span>{car.fuel}</span>
              </div>
              <div className="spec-item">
                <Info size={20} className="text-secondary" />
                <span>{car.ac}</span>
              </div>
            </div>

            <div className="pricing-card">
              <h3 className="pricing-title">Tarif Sewa</h3>
              <div className="price-row">
                <span>1-2 Hari</span>
                <strong>Rp {car.price}.000 <small>/hari</small></strong>
              </div>
              <div className="price-row highlight">
                <span>5 Hari</span>
                <strong>Rp {car.price - 25}.000 <small>/hari</small></strong>
              </div>
              <div className="price-row highlight">
                <span>&gt; 7 Hari</span>
                <strong>Rp {car.price - 50}.000 <small>/hari</small></strong>
              </div>
            </div>

            <div className="booking-card mt-8">
               <h3 className="mb-4 text-primary">Pesan Kendaraan Ini</h3>
               <form className="booking-form" onSubmit={handleSubmit}>
                 <div className="form-group">
                   <label>Nama Lengkap</label>
                   <input type="text" name="name" className="form-control" placeholder="Masukkan nama..." value={formData.name} onChange={handleChange} required />
                 </div>
                 <div className="form-group grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label>Tanggal Mulai</label>
                      <input type="date" name="startDate" className="form-control" value={formData.startDate} onChange={handleChange} required />
                    </div>
                    <div>
                      <label>Durasi (Hari)</label>
                      <input type="number" name="duration" className="form-control" min="1" value={formData.duration} onChange={handleChange} required />
                    </div>
                 </div>
                 <div className="form-group">
                    <label>Layanan</label>
                    <select name="service" className="form-control" value={formData.service} onChange={handleChange}>
                      <option>Lepas Kunci</option>
                      <option>Dengan Supir</option>
                    </select>
                 </div>
                 <button type="submit" className="btn btn-primary w-full mt-4 flex items-center justify-center gap-2">
                   <Check size={20} /> Cek Ketersediaan via WA
                 </button>
               </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailMobil;
