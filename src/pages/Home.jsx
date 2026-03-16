import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Services from '../components/Services';
import FleetPreview from '../components/FleetPreview';
import { Shield, Clock, ThumbsUp, Check, Star } from 'lucide-react';

const WhyUs = () => {
  const reasons = [
    { icon: <Shield size={32} />, title: "Armada Terawat (Max 5 Tahun)", desc: "Setiap mobil melewati pengecekan rutin dan pembersihan intensif sebelum digunakan." },
    { icon: <Check size={32} />, title: "Tanpa Biaya Tersembunyi", desc: "Harga transparan, sudah termasuk asuransi dasar. Tidak ada biaya dadakan." },
    { icon: <Clock size={32} />, title: "Proses Cepat, 5 Menit Jadi", desc: "Booking via WhatsApp, kirim persyaratan, mobil langsung siap digunakan atau diantar." },
    { icon: <ThumbsUp size={32} />, title: "Lebih dari 1.000 Pelanggan", desc: "Dipercaya oleh wisatawan, pebisnis, dan keluarga untuk mobilitas di Purwokerto." }
  ];

  return (
    <section className="section bg-light" id="mengapa-kami">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Mengapa Memilih Abadi Rent Car?</h2>
          <p className="section-subtitle">Komitmen Kami untuk Perjalanan Terbaik Anda</p>
        </div>
        <div className="why-us-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="why-us-card">
              <div className="reason-icon text-primary mb-4">{reason.icon}</div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-desc">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "@wisatawan_2025", text: "Mobil bersih, supir sopan banget, harga sesuai kantong. Rekomendasi banget buat keliling Purwokerto!", rating: 5 },
    { name: "Budi Santoso", text: "Proses cepat dan nggak ribet. Mobil dianter ke stasiun tepat waktu. Mantap!", rating: 5 },
    { name: "Siti Aminah", text: "Sewa lepas kunci di Abadi Rent Car sangat mudah. Mobilnya juga keluaran baru dan nyaman.", rating: 5 }
  ];

  return (
    <section className="section bg-white" id="testimoni">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Apa Kata Mereka?</h2>
          <p className="section-subtitle">Ribuan pelanggan telah mempercayakan perjalanannya bersama kami</p>
        </div>
        <div className="testimonials-grid">
          {reviews.map((review, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars mb-3 text-gold flex gap-1">
                {[...Array(review.rating)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="reviewer-name mt-4 font-bold text-primary">- {review.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => (
  <section className="cta-section text-center">
    <div className="container">
      <h2 className="cta-title">Siap Jelajahi Purwokerto?</h2>
      <p className="cta-desc">Hubungi kami sekarang untuk mendapatkan penawaran terbaik dan pastikan kendaraan Anda tersedia.</p>
    </div>
  </section>
);

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <FleetPreview />
      <WhyUs />
      <Testimonials />
      <CTASection />
    </>
  );
};

export default Home;
