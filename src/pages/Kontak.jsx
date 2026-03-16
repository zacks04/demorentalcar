import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Kontak = () => {
  return (
    <>
      <div className="page-header">
        <div className="container text-center">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Hubungi Kami</h1>
          <p className="hero-subtitle">Kami Siap Melayani 24 Jam Nonstop</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '3rem' }}>
            
            <div className="contact-grid">
              <div className="contact-card text-center" style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                <Phone size={40} className="text-secondary" style={{ margin: '0 auto 1.5rem auto' }} />
                <h3 className="mb-2" style={{ color: 'var(--primary)' }}>Telepon / WhatsApp</h3>
                <p className="text-muted mb-4">Admin kami siap merespons dengan cepat.</p>
                <a href="https://wa.me/6281329278882" className="btn btn-primary" target="_blank" rel="noreferrer">
                  0813-2927-8882
                </a>
              </div>

              <div className="contact-card text-center" style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                <MapPin size={40} className="text-secondary" style={{ margin: '0 auto 1.5rem auto' }} />
                <h3 className="mb-2" style={{ color: 'var(--primary)' }}>Alamat Kantor</h3>
                <p className="text-muted mb-4">Jl. Raya Purwokerto No.123, Banyumas, Jawa Tengah 53111</p>
                <a href="#map" className="btn btn-outline-primary">Lihat Peta</a>
              </div>

              <div className="contact-card text-center" style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                <Clock size={40} className="text-secondary" style={{ margin: '0 auto 1.5rem auto' }} />
                <h3 className="mb-2" style={{ color: 'var(--primary)' }}>Jam Operasional</h3>
                <p className="text-muted mb-4">Pesan 24 jam via WhatsApp. Garasi buka setiap hari pukul 08:00 - 20:00.</p>
                <Link to="/armada" className="btn btn-outline-primary">Pesan Sekarang</Link>
              </div>
            </div>

            <div className="detail-grid" style={{ margin: '3rem 0', alignItems: 'flex-start' }} id="map">
              {/* Map Col */}
              <div className="map-wrapper" style={{ height: '100%', minHeight: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                <iframe 
                  title="Google Maps Lokasi Abadi Rent Car"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126601.21882676766!2d109.1764654922116!3d-7.430030230219662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655c3136423d1d%3A0x4027a76e352e4a0!2sPurwokerto%2C%20Kabupaten%20Banyumas%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1683935402377!5m2!1sid!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '450px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade">
                </iframe>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Kontak;
