import { useEffect } from 'react';
import { Phone, MapPin, Mail, Instagram, Music } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  useEffect(() => {
    const updateFooterAccordion = () => {
      const isMobile = window.matchMedia('(max-width: 640px)').matches;
      document.querySelectorAll('details.footer-accordion').forEach((detail) => {
        if (isMobile) {
          detail.removeAttribute('open');
        } else {
          detail.setAttribute('open', '');
        }
      });
    };

    updateFooterAccordion();
    window.addEventListener('resize', updateFooterAccordion);
    return () => window.removeEventListener('resize', updateFooterAccordion);
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
               <div className="logo-icon white">
                 <img src="/logoabadi.png" alt="Abadi Rent Car" />
               </div>
               <div className="logo-text">
                 <span className="logo-title">ABADI</span>
                 <span className="logo-sub">RENT CAR</span>
               </div>
            </Link>
            <p className="footer-desc">
              Solusi sewa mobil Purwokerto terlengkap, terpercaya, dan tanpa ribet. Kami menyediakan layanan lepas kunci dan dengan supir untuk perjalanan Anda.
            </p>
            <div className="social-links">
              <a href="https://instagram.com/abadirentcarpwt" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.tiktok.com/@abadirentcarpwt" target="_blank" rel="noreferrer" aria-label="TikTok">
                <Music size={20} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <details className="footer-col footer-accordion" open>
            <summary className="footer-heading">Layanan Kami</summary>
            <div className="footer-accordion-body">
              <ul className="footer-links">
                <li><Link to="/armada">Sewa Mobil Harian</Link></li>
                <li><Link to="/armada">Sewa Mobil Bulanan</Link></li>
                <li><Link to="/layanan">Rental Lepas Kunci</Link></li>
                <li><Link to="/layanan">Sewa Dengan Supir</Link></li>
                <li><Link to="/layanan">Antar Jemput Bandara/Stasiun</Link></li>
              </ul>
            </div>
          </details>

          {/* Contact Col */}
          <details className="footer-col footer-accordion" open>
            <summary className="footer-heading">Hubungi Kami</summary>
            <div className="footer-accordion-body">
              <ul className="footer-contact">
                <li>
                  <MapPin size={18} className="contact-icon" />
                  <span>Jl. Raya Purwokerto No.123, Banyumas, Jawa Tengah 53111</span>
                </li>
                <li>
                  <Phone size={18} className="contact-icon" />
                  <a href="tel:+6281329278882">0813-2927-8882</a>
                </li>
                <li>
                  <Mail size={18} className="contact-icon" />
                  <a href="mailto:info@abadirentcar.com">info@abadirentcar.com</a>
                </li>
                <li>
                  <Instagram size={18} className="contact-icon" />
                  <a href="https://instagram.com/abadirentcarpwt" target="_blank" rel="noreferrer">@abadirentcarpwt</a>
                </li>
                <li>
                  <Music size={18} className="contact-icon" />
                  <a href="https://www.tiktok.com/@abadirentcarpwt" target="_blank" rel="noreferrer">@abadirentcarpwt</a>
                </li>
                <li>
                  <span>🕒 Setiap Hari 08:00 - 20:00</span>
                </li>
              </ul>
            </div>
          </details>

          {/* Mini Map Col (Optional: can just be an image or iframe placeholder) */}
          <details className="footer-col map-col footer-accordion" open>
            <summary className="footer-heading">Lokasi Kami</summary>
            <div className="footer-accordion-body map-placeholder">
              <iframe 
                title="Google Maps Lokasi Abadi Rent Car"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126601.21882676766!2d109.1764654922116!3d-7.430030230219662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655c3136423d1d%3A0x4027a76e352e4a0!2sPurwokerto%2C%20Kabupaten%20Banyumas%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1683935402377!5m2!1sid!2sid" 
                width="100%" 
                height="150" 
                style={{ border: 0, borderRadius: '8px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </details>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Abadi Rent Car Purwokerto. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="#">Syarat & Ketentuan</Link>
            <Link to="#">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
