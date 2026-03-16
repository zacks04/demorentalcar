import React from 'react';
import { Award, Users, Car, Heart } from 'lucide-react';

const Tentang = () => {
  const stats = [
    { icon: <Users size={40} />, value: '1.437+', label: 'Pelanggan Puas' },
    { icon: <Award size={40} />, value: '10+', label: 'Tahun Pengalaman' },
    { icon: <Car size={40} />, value: '30+', label: 'Unit Armada' },
    { icon: <Heart size={40} />, value: '100%', label: 'Layanan Terbaik' },
  ];

  return (
    <>
      <div className="page-header">
        <div className="container text-center">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Tentang Kami</h1>
          <p className="hero-subtitle">Mengenal Lebih Dekat Abadi Rent Car Purwokerto</p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="container">
          <div className="detail-grid" style={{ alignItems: 'center' }}>
            <div className="main-image-wrapper">
               <img src="briosatya.png" alt="Armada Abadi Rent Car" className="main-image" />
            </div>
            <div className="about-content" style={{ padding: '0 2rem' }}>
              <h2 className="section-title mb-4">Teman Perjalanan Anda Sejak 2015</h2>
              <p className="mb-4" style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Abadi Rent Car hadir 10 tahun yang lalu dengan satu misi sederhana: 
                <strong> memberikan layanan sewa mobil di Purwokerto yang jujur, tanpa biaya tersembunyi, dan selalu bisa diandalkan.</strong>
              </p>
              <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
                Kami percaya mobilitas adalah kunci dari kelancaran bisnis, momen wisata keluarga, hingga hal penting lainnya. 
                Oleh karena itu, setiap mobil di armada kami selalu melalui proses pengecekan yang ketat sebelum kunci diserahkan kepada Anda.
              </p>
              <p className="mb-6 font-bold" style={{ color: 'var(--primary)' }}>
                Komitmen kami: Armada Terawat, Supir Profesional, dan Kepuasan Anda.
              </p>
              <div className="founder-quote" style={{ borderLeft: '4px solid var(--secondary)', paddingLeft: '1.5rem', fontStyle: 'italic' }}>
                "Kami tidak sekadar menyewakan mobil, kami memastikan Anda sampai di tujuan dengan senyum dan rasa aman."
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="stats-grid" style={{ textAlign: 'center' }}>
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card" style={{ padding: '2rem', background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                <div className="stat-icon" style={{ color: 'var(--secondary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>{stat.value}</div>
                <div style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Tentang;
