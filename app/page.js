'use client';

import { useState } from 'react';
import { useAppData } from './hooks/AppDataContext.jsx';
import { formatDate } from './utils/quizHelpers';

const VIDEOS_HOME = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/3JZ_D3ELwOQ'
];

const GALLERY = [
  '/images/gallery/g1.jpg',
  '/images/gallery/g2.jpg',
  '/images/gallery/g3.jpg',
  '/images/gallery/g4.jpg',
  '/images/gallery/g5.jpg',
  '/images/gallery/g6.jpg'
];

const DONS = [
  { type: 'Moncash', value: '+509 3700 0001', icon: 'fa-mobile-screen' },
  { type: 'Natcash', value: '+509 3700 0002', icon: 'fa-mobile-screen' },
  { type: 'Compte Bancaire', value: 'BNC 0123 4567 8901', icon: 'fa-building-columns' },
  { type: 'Zelle', value: 'don@eglise-grace.org', icon: 'fa-money-bill-transfer' }
];

export default function HomePage() {
  const { events, members } = useAppData();
  const [filter, setFilter] = useState('Toutes');
  const [copied, setCopied] = useState(null);

  const copy = (val, key) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(val);
    }
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const filteredEvents = events
    .filter((e) => filter === 'Toutes' || e.lieu === filter)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const pasteur = members.find((m) => m.role === 'Pasteur');

  return (
    <>
      {/* HERO AVEC IMAGE hero3.jpeg EN ARRIÈRE-PLAN */}
      <section 
        className="hero"
        style={{
          backgroundImage: 'linear-gradient(rgba(30, 42, 47, 0.65), rgba(30, 42, 47, 0.75)), url(/images/hero1.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#fff'
        }}
      >
        <div className="container-x fade-in">
          <div
            style={{
              display: 'inline-block',
              padding: '0.4rem 1rem',
              borderRadius: 999,
              background: 'rgba(233, 196, 106, 0.2)',
              border: '1px solid rgba(233, 196, 106, 0.4)',
              fontSize: '0.85rem',
              marginBottom: '1rem'
            }}
          >
            <i className="fa-solid fa-dove" /> Bienvenue dans la maison du Père
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.75rem)', marginBottom: '1rem', textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
            Église de DIEU de la Grâce<br />par la Foi en Christ
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: '720px', margin: '0 auto 2rem', opacity: 0.95 }}>
            Une communauté de foi, d'espérance et d'amour. Venez découvrir la grâce
            transformatrice de Jésus-Christ dans nos cultes et nos activités.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#evenements" className="btn btn-primary">
              <i className="fa-solid fa-calendar-days" /> Nos événements
            </a>
            <a href="/membres" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>
              <i className="fa-solid fa-people-group" /> Rejoindre la communauté
            </a>
          </div>
        </div>
      </section>

      {/* NOTRE MISSION */}
      <section className="section bg-cream">
        <div className="container-x">
          <h2 className="section-title">Notre Mission</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Proclamer l'amour de Dieu, faire des disciples et transformer les vies par la grâce.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginTop: '2rem'
            }}
          >
            <div className="card" style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'var(--gradient-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 26, margin: '0 auto 1rem'
                }}
              >
                <i className="fa-solid fa-book-bible" />
              </div>
              <h3 style={{ color: 'var(--color-gold)' }}>Enseigner</h3>
              <p>La Parole de Dieu est au centre de notre vie. Nous étudions les Écritures avec cœur et intelligence.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'var(--gradient-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 26, margin: '0 auto 1rem'
                }}
              >
                <i className="fa-solid fa-hand-holding-heart" />
              </div>
              <h3 style={{ color: 'var(--color-gold)' }}>Servir</h3>
              <p>Nous servons notre prochain avec amour, humilité et compassion, à l'image de Jésus-Christ.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'var(--gradient-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 26, margin: '0 auto 1rem'
                }}
              >
                <i className="fa-solid fa-globe" />
              </div>
              <h3 style={{ color: 'var(--color-gold)' }}>Témoigner</h3>
              <p>Nous partageons l'Évangile avec audace et amour dans nos communautés de Bobin et Fortin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NOTRE HISTOIRE - remplace "Notre Pasteur" */}
<section className="section">
  <div className="container-x">
    <h2 className="section-title">Notre Histoire</h2>
    <div className="gold-divider" />
    <div
      className="card fade-in"
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(180px, 220px) 1fr',
        gap: '2rem',
        alignItems: 'center',
        maxWidth: 900,
        margin: '0 auto',
        marginTop: '2rem'
      }}
    >
      {/* Logo à la place de ER */}
      <div
        style={{
          width: '100%',
          aspectRatio: '1',
          borderRadius: '50%',
          overflow: 'hidden',
          background: 'var(--gradient-gold)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-md)',
          border: '3px solid var(--color-gold-light)'
        }}
      >
        <img
          src="/images/logo.jpg"
          alt="Logo Église de DIEU de la Grâce"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = '<span style="font-size: 60px; color: #fff; font-family: var(--font-serif); font-weight: 700;">✝</span>';
          }}
        />
      </div>
      <div>
        <h3 style={{ color: 'var(--color-gold)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
          Notre Pasteur
        </h3>
        <p style={{ fontSize: '1.1rem', color: 'var(--color-gold-medium)', fontWeight: 600, marginBottom: '0.75rem' }}>
          Pasteur Élisée Rome
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic', marginBottom: '0.75rem' }}>
          « La grâce de Dieu suffit, car ma puissance s'accomplit dans la faiblesse. » — 2 Corinthiens 12:9
        </p>
        <p style={{ color: 'var(--color-text)', lineHeight: 1.7 }}>
          Le Pasteur Élisée Rome est le fondateur et le leader spirituel de l'Église de DIEU de la Grâce 
          par la Foi en Christ. Son parcours est marqué par une rencontre profonde avec la grâce de Dieu 
          qui l'a transformé et appelé au ministère.
        </p>
        <p style={{ color: 'var(--color-text)', lineHeight: 1.7, marginTop: '0.5rem' }}>
          Avec une passion pour la Parole de Dieu et un amour sincère pour les âmes, il enseigne avec 
          clarté et onction, guidant la communauté dans la foi en Jésus-Christ. Son engagement envers 
          les églises de Bobin et Fortin reflète sa vision d'une Église vivante, unie et ancrée dans 
          la grâce.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* GALERIE */}
      <section className="section bg-cream-light">
        <div className="container-x">
          <h2 className="section-title">Galerie</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">Quelques moments forts de notre communauté</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginTop: '2rem'
            }}
          >
            {GALLERY.map((src, i) => (
              <div
                key={i}
                style={{
                  aspectRatio: '1',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  background: 'var(--gradient-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: 38,
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <i className="fa-solid fa-image" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="evenements" className="section">
        <div className="container-x">
          <h2 className="section-title">Événements à venir</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">Retrouvez toutes nos activités et cultes</p>

          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              justifyContent: 'center',
              marginBottom: '2rem',
              flexWrap: 'wrap'
            }}
          >
            {['Toutes', 'Bobin', 'Fortin'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={filter === f ? 'btn btn-primary' : 'btn btn-outline'}
                style={{ padding: '0.4rem 1.25rem' }}
              >
                {f}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {filteredEvents.map((e) => {
              const ferme = e.statut === 'FERMÉ';
              return (
                <div key={e.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <span className="badge badge-gold">
                      <i className="fa-solid fa-location-dot" /> {e.lieu}
                    </span>
                    <span className={`badge ${ferme ? 'badge-error' : 'badge-success'}`}>
                      {e.statut}
                    </span>
                  </div>
                  <h3 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem' }}>{e.titre}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{e.description}</p>
                  <div
                    style={{
                      marginTop: '1rem',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--color-border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-secondary)'
                    }}
                  >
                    <span><i className="fa-regular fa-calendar" style={{ color: 'var(--color-gold)' }} /> {formatDate(e.date)}</span>
                    <span><i className="fa-regular fa-clock" style={{ color: 'var(--color-gold)' }} /> {e.heure}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DONS */}
      <section id="dons" className="section bg-cream">
        <div className="container-x">
          <h2 className="section-title">Faire un don</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            « Que chacun donne comme il l'a résolu en son cœur, non avec regret ou par contrainte,
            car Dieu aime celui qui donne avec joie. » — 2 Corinthiens 9:7
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              maxWidth: 900,
              margin: '2rem auto 0'
            }}
          >
            {DONS.map((d, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 56, height: 56, borderRadius: '50%',
                    background: 'var(--gradient-gold)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 22, margin: '0 auto 0.75rem'
                  }}
                >
                  <i className={`fa-solid ${d.icon}`} />
                </div>
                <h4 style={{ color: 'var(--color-gold)', marginBottom: '0.4rem' }}>{d.type}</h4>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.85rem', wordBreak: 'break-all' }}>{d.value}</p>
                <button
                  onClick={() => copy(d.value, d.type)}
                  className="btn btn-outline"
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}
                >
                  {copied === d.type ? (
                    <><i className="fa-solid fa-check" /> Copié !</>
                  ) : (
                    <><i className="fa-regular fa-copy" /> Copier</>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container-x">
          <h2 className="section-title">Nous contacter</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">Venez nous rendre visite ou contactez-nous</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginTop: '2rem'
            }}
          >
            <div className="card">
              <h3 style={{ color: 'var(--color-gold)', marginBottom: '0.85rem' }}>
                <i className="fa-solid fa-church" /> Église de Bobin
              </h3>
              <p><i className="fa-solid fa-location-dot" style={{ color: 'var(--color-gold)' }} /> Bobin, Haïti</p>
              <p><i className="fa-solid fa-phone" style={{ color: 'var(--color-gold)' }} /> +509 3456 7890</p>
              <p><i className="fa-regular fa-clock" style={{ color: 'var(--color-gold)' }} /> Dimanche — 9h00</p>
              <p><i className="fa-regular fa-clock" style={{ color: 'var(--color-gold)' }} /> Mercredi — 18h00 (Prière)</p>
            </div>
            <div className="card">
              <h3 style={{ color: 'var(--color-gold)', marginBottom: '0.85rem' }}>
                <i className="fa-solid fa-church" /> Église de Fortin
              </h3>
              <p><i className="fa-solid fa-location-dot" style={{ color: 'var(--color-gold)' }} /> Fortin, Haïti</p>
              <p><i className="fa-solid fa-phone" style={{ color: 'var(--color-gold)' }} /> +509 3456 7891</p>
              <p><i className="fa-regular fa-clock" style={{ color: 'var(--color-gold)' }} /> Dimanche — 9h00</p>
              <p><i className="fa-regular fa-clock" style={{ color: 'var(--color-gold)' }} /> Vendredi — 19h00 (Étude)</p>
            </div>
            <div className="card" style={{ background: 'var(--gradient-gold)', color: '#fff' }}>
              <h3 style={{ color: '#fff', marginBottom: '0.85rem' }}>
                <i className="fa-solid fa-envelope" /> Nous écrire
              </h3>
              <p>contact@eglise-grace.org</p>
              <p style={{ marginTop: '0.85rem', fontStyle: 'italic' }}>
                « Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos. » — Matthieu 11:28
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}