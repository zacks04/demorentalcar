import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/6281329278882?text=Halo%20Abadi%20Rent%20Car,%20saya%20mau%20bertanya%20seputar%20sewa%20mobil." 
      className="floating-wa"
      target="_blank" 
      rel="noreferrer"
      aria-label="Chat via WhatsApp"
    >
      <div className="floating-wa-bubble">Chat Kami!</div>
      <MessageCircle size={32} />
    </a>
  );
};

export default FloatingWhatsApp;
