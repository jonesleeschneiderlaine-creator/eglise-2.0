'use client';

import Link from 'next/link';

const ROLE_COLOR = {
  Pasteur: '#b8860b',
  Diacre: '#c9a03d',
  Animateur: '#d4a33a',
  Responsable: '#e9c46a',
  Membre: '#3e2c22'
};

export default function MemberCard({ member }) {
  const initials = member.nom.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const color = ROLE_COLOR[member.role] || '#b8860b';

  return (
    <Link href={`/membres/${member.id}`} className="card" style={{ textAlign: 'center', display: 'block', textDecoration: 'none', color: 'inherit' }}>
      <div
        style={{
          width: 90, height: 90, borderRadius: '50%',
          background: `linear-gradient(135deg, ${color}, #d4a33a)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 30, fontWeight: 700,
          fontFamily: 'var(--font-serif)', margin: '0 auto 0.85rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        {initials}
      </div>
      <h3 style={{ color: 'var(--color-gold)', fontSize: '1.15rem', marginBottom: '0.3rem' }}>{member.nom}</h3>
      <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>{member.role}</span>
      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem', wordBreak: 'break-word' }}>
        <i className="fa-regular fa-envelope" /> {member.email}
      </p>
    </Link>
  );
}
