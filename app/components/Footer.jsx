'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#1e2a2f',
        color: '#fefaf0',
        marginTop: '4rem',
        paddingTop: '3rem'
      }}
    >
      <div className="container-x" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', paddingBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
            <div
              style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'linear-gradient(135deg, #b8860b, #d4a33a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700
              }}
            >
              G
            </div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.2rem', fontWeight: 600 }}>La Grâce</div>
              <div style={{ fontSize: '0.78rem', opacity: 0.75 }}>par la Foi en Christ</div>
            </div>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.6 }}>
            Une communauté de foi, d'espérance et d'amour. Nous proclamons la grâce de Dieu
            manifestée par la foi en Jésus-Christ.
          </p>
        </div>

        <div>
          <h4 style={{ color: '#e9c46a', fontSize: '1.1rem', marginBottom: '0.85rem' }}>Navigation</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link href="/" style={{ color: '#fefaf0', opacity: 0.85 }}>Accueil</Link></li>
            <li><Link href="/membres" style={{ color: '#fefaf0', opacity: 0.85 }}>Membres</Link></li>
            <li><Link href="/video" style={{ color: '#fefaf0', opacity: 0.85 }}>Vidéos</Link></li>
            <li><Link href="/#evenements" style={{ color: '#fefaf0', opacity: 0.85 }}>Événements</Link></li>
            <li><Link href="/#dons" style={{ color: '#fefaf0', opacity: 0.85 }}>Dons</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#e9c46a', fontSize: '1.1rem', marginBottom: '0.85rem' }}>Lieux de culte</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
            <li>
              <i className="fa-solid fa-location-dot" style={{ color: '#e9c46a', marginRight: 8 }} />
              Bobin, Haïti
            </li>
            <li>
              <i className="fa-solid fa-location-dot" style={{ color: '#e9c46a', marginRight: 8 }} />
              Fortin, Haïti
            </li>
            <li>
              <i className="fa-solid fa-clock" style={{ color: '#e9c46a', marginRight: 8 }} />
              Dimanche — 9h00
            </li>
            <li>
              <i className="fa-solid fa-clock" style={{ color: '#e9c46a', marginRight: 8 }} />
              Mercredi — 18h00 (Prière)
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#e9c46a', fontSize: '1.1rem', marginBottom: '0.85rem' }}>Suivez-nous</h4>
          <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1rem' }}>
            <a href="#" aria-label="Facebook" style={socialBtn}><i className="fa-brands fa-facebook-f" /></a>
            <a href="#" aria-label="YouTube" style={socialBtn}><i className="fa-brands fa-youtube" /></a>
            <a href="#" aria-label="Instagram" style={socialBtn}><i className="fa-brands fa-instagram" /></a>
            <a href="#" aria-label="WhatsApp" style={socialBtn}><i className="fa-brands fa-whatsapp" /></a>
          </div>
          <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>
            « Car c'est par la grâce que vous êtes sauvés, par le moyen de la foi. » — Éphésiens 2:8
          </p>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(233, 196, 106, 0.15)',
          padding: '1rem 0',
          textAlign: 'center',
          fontSize: '0.85rem',
          opacity: 0.75
        }}
      >
        © {new Date().getFullYear()} Église de DIEU de la Grâce par la Foi en Christ — Tous droits réservés.
      </div>
    </footer>
  );
}

const socialBtn = {
  width: 38,
  height: 38,
  borderRadius: '50%',
  background: 'rgba(233, 196, 106, 0.15)',
  color: '#e9c46a',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.25s ease'
};
