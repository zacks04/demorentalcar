import React from 'react';
import { Key, User, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <Key size={32} />,
      title: 'Rental Lepas Kunci',
      desc: 'Bebas atur jadwal sendiri, privasi terjaga. Harga terjangkau mulai 250k/hari.',
      link: '/layanan'
    },
    {
      id: 2,
      icon: <User size={32} />,
      title: 'Dengan Supir',
      desc: 'Supir ramah, profesional, kenal jalan, dan siap antar ke mana saja tujuan Anda.',
      link: '/layanan'
    },
    {
      id: 3,
      icon: <MapPin size={32} />,
      title: 'Antar Jemput Gratis',
      desc: 'Mobil langsung diantar ke lokasi Anda. Gratis ongkos kirim khusus dalam kota Purwokerto.',
      link: '/layanan'
    }
  ];

  return (
    <section className="section bg-light" id="layanan">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Layanan Unggulan Kami</h2>
          <p className="section-subtitle">Sesuaikan dengan Kebutuhan Perjalanan Anda</p>
        </div>

        <div className="grid services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <Link to={service.link} className="service-link">
                Detail Layanan &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
