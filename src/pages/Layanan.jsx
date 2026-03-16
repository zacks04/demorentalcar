import React from 'react';
import { Key, User, MapPin, Calendar, Clock, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Layanan = () => {
  const allServices = [
    {
      icon: <Key size={36} />,
      title: 'Rental Lepas Kunci',
      desc: 'Sewa mobil tanpa supir untuk privasi dan fleksibilitas maksimal. Cocok untuk Anda yang sudah familiar dengan rute Purwokerto dan sekitarnya.',
      features: ['Bebas atur jadwal', 'Privasi lebih terjaga', 'Syarat sewa mudah (KTP & KK/ID Kerja)']
    },
    {
      icon: <User size={36} />,
      title: 'Sewa Mobil Dengan Supir',
      desc: 'Nikmati perjalanan tanpa lelah dengan supir berpengalaman kami yang ramah dan mengenal baik rute-rute wisata di Banyumas.',
      features: ['Terbebas dari rasa capek', 'Supir sekaligus tour guide lokal', 'Sudah termasuk biaya makan supir']
    },
    {
      icon: <MapPin size={36} />,
      title: 'Antar Jemput Bandara/Stasiun',
      desc: 'Layanan drop-off atau pick-up dari Stasiun Purwokerto, Bandara Jenderal Besar Soedirman (Purbalingga), YIA, dan lainnya.',
      features: ['Tepat waktu', 'Bantuan bawa barang', 'Tarif flat sesuai zona']
    },
    {
      icon: <Calendar size={36} />,
      title: 'Sewa Mobil Bulanan',
      desc: 'Solusi transportasi untuk perusahaan atau instansi dengan kontrak bulanan atau tahunan. Lebih hemat dibanding beli aset.',
      features: ['Perawatan rutin dari kami', 'Mobil pengganti jika mogok', 'Harga khusus korporat']
    },
    {
      icon: <Briefcase size={36} />,
      title: 'Perjalanan Bisnis (Corporate)',
      desc: 'Kami menyediakan armada premium (Innova Reborn, Fortuner, Alphard) siap melayani tamu VIP perusahaan Anda.',
      features: ['Invoice resmi perusahaan', 'Supir berseragam', 'Unit selalu wangi dan bersih']
    },
    {
      icon: <Clock size={36} />,
      title: 'Sewa Hitungan Jam & Harian',
      desc: 'Butuh mobil untuk acara wisuda, nikahan, atau sekadar keliling kota? Kami sediakan paket sewa mulai dari 12 jam hingga harian.',
      features: ['Paket 12 & 24 Jam', 'Bisa perpanjang dadakan', 'Tersedia unit banyak']
    }
  ];

  return (
    <>
      <div className="page-header">
        <div className="container text-center">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Layanan Kami</h1>
          <p className="hero-subtitle">Solusi Mobilitas Anda di Purwokerto dan Sekitarnya</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="services-grid">
            {allServices.map((service, idx) => (
              <div key={idx} className="service-card" style={{ textAlign: 'left', padding: '2rem' }}>
                <div className="service-icon-wrapper" style={{ margin: '0 0 1.5rem 0', width: '60px', height: '60px' }}>
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <ul className="car-specs" style={{ flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                   {service.features.map((f, i) => (
                      <li key={i}>{f}</li>
                   ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="booking-card mt-12 text-center" style={{ maxWidth: '800px', margin: '3rem auto 0' }}>
            <h3 className="mb-4" style={{ color: 'white', fontSize: '1.5rem' }}>Punya Kebutuhan Khusus?</h3>
            <p className="mb-6">Hubungi customer service kami untuk mendiskusikan kebutuhan transportasi Anda. Kami siap memberikan solusi terbaik.</p>
            <a href="https://wa.me/6281329278882" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ backgroundColor: 'white', color: 'var(--primary)' }}>
              Konsultasi Gratis via WA
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Layanan;
