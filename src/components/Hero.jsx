import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        {/* We can use a placeholder image or CSS gradient for now */}
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text-content">
          <h1 className="hero-title animate-fade-in">
            Jangan Biarkan Mobilitas Anda Terhambat – Solusi Rental Mobil Purwokerto Siap 24 Jam!
          </h1>
          <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s', margin: '0 auto 2rem', maxWidth: '800px' }}>
            Sewa Mobil Purwokerto – Terlengkap, Terpercaya, Tanpa Ribet. <br className="hidden-mobile" />
            Harian, Mingguan, Bulanan. Lepas Kunci atau Dengan Supir. Antar Jemput Gratis Area Purwokerto.
          </p>
          
          

          <div 
  className="hero-cta animate-fade-in"
  style={{
    animationDelay: '0.6s',
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    flexWrap: 'wrap'
  }}
>
            <a href="https://wa.me/6281329278882" target="_blank" rel="noreferrer" className="btn btn-primary">
              Saya Mau Sewa Mobil
            </a>
            <Link to="/armada" className="btn btn-outline">
              Lihat Armada
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
