'use client';

import Link from 'next/link';

const VIDEOS = [
  {
    id: 1,
    titre: 'La grâce qui transforme',
    description: 'Un message puissant sur la grâce de Dieu manifestée dans nos vies.',
    date: '2026-05-12',
    embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 2,
    titre: 'La foi qui déplace les montagnes',
    description: 'Enseignement sur la puissance de la foi en Christ.',
    date: '2026-04-28',
    embed: 'https://www.youtube.com/embed/3JZ_D3ELwOQ'
  },
  {
    id: 3,
    titre: 'Marcher par la foi, non par la vue',
    description: 'Pasteur Élisée Rome partage sur la confiance en Dieu dans les épreuves.',
    date: '2026-04-14',
    embed: 'https://www.youtube.com/embed/tVj0ZTS4WF4'
  },
  {
    id: 4,
    titre: 'Louange et adoration — Session spéciale',
    description: "Un moment de louange avec la chorale de l'église de Bobin.",
    date: '2026-03-30',
    embed: 'https://www.youtube.com/embed/9bZkp7q19f0'
  }
];

function formatDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function VideoPage() {
  return (
    <>
      <section
        style={{
          background: 'linear-gradient(rgba(30,42,47,0.65), rgba(30,42,47,0.75)), var(--gradient-gold)',
          color: '#fff',
          padding: '5rem 0 4rem',
          textAlign: 'center'
        }}
      >
        <div className="container-x">
          <Link href="/" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff', marginBottom: '1.5rem' }}>
            <i className="fa-solid fa-arrow-left" /> Retour à l'accueil
          </Link>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Nos Vidéos</h1>
          <p style={{ opacity: 0.95, marginTop: '0.5rem' }}>
            Prédications, enseignements et louanges de notre communauté.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {VIDEOS.map((v) => (
              <div key={v.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000' }}>
                  <iframe
                    src={v.embed}
                    title={v.titre}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0
                    }}
                  />
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>
                    <i className="fa-regular fa-calendar" /> {formatDate(v.date)}
                  </span>
                  <h3 style={{ color: 'var(--color-gold)', margin: '0.5rem 0' }}>{v.titre}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{v.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/" className="btn btn-primary">
              <i className="fa-solid fa-arrow-left" /> Retour à l'accueil
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
