import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const articles = [
    {
      id: 1,
      title: '5 Tempat Wisata Keluarga di Purwokerto yang Wajib Dikunjungi',
      excerpt: 'Baturraden, Small World, hingga alun-alun. Simak daftar tempat liburan seru untuk anak dan keluarga di Purwokerto.',
      date: '10 Agus 2025',
      author: 'Admin Abadi',
      category: 'Wisata',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 2,
      title: 'Tips Memilih Mobil Rental untuk Perjalanan Bisnis',
      excerpt: 'Kenyamanan dan representasi sangat penting saat business trip. Berikut panduan memilih mobil yang tepat untuk Anda.',
      date: '05 Agus 2025',
      author: 'Tim Editorial',
      category: 'Tips & Trik',
      image: 'https://images.unsplash.com/photo-1590362891991-f700b74b88e4?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 3,
      title: 'Sewa Mobil Bulanan vs Beli Kendaraan Operasional, Mana Lebih Hemat?',
      excerpt: 'Perusahaan sering dilema antara membeli aset atau menyewa. Artikel ini membedah efisiensi dari rental mobil bulanan.',
      date: '28 Jul 2025',
      author: 'Admin Abadi',
      category: 'Bisnis',
      image: 'https://images.unsplash.com/photo-1629897148566-a33abdf623a9?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <>
      <div className="page-header">
        <div className="container text-center">
          <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Artikel & Tips</h1>
          <p className="hero-subtitle">Informasi seputar wisata Purwokerto dan panduan sewa mobil</p>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <div className="blog-grid">
            {articles.map((article) => (
              <article key={article.id} className="blog-card" style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                <div className="blog-img-wrapper" style={{ position: 'relative', height: '220px' }}>
                  <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="car-tag" style={{ background: 'var(--primary)' }}>{article.category}</span>
                </div>
                <div className="blog-content" style={{ padding: '1.5rem' }}>
                  <div className="blog-meta flex gap-4 text-muted mb-3" style={{ fontSize: '0.875rem' }}>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {article.date}</span>
                    <span className="flex items-center gap-1"><User size={14} /> {article.author}</span>
                  </div>
                  <h3 className="blog-title mb-3" style={{ fontSize: '1.25rem', color: 'var(--primary)', lineHeight: '1.4' }}>
                    {/* Placeholder link down below just points to /blog for now */}
                    <Link to={`/blog`} className="hover:text-secondary">{article.title}</Link>
                  </h3>
                  <p className="blog-excerpt text-muted mb-4">{article.excerpt}</p>
                  <Link to={`/blog`} className="service-link font-bold">
                    Baca Selengkapnya <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
            <button className="btn btn-outline-primary">Muat Lebih Banyak...</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
