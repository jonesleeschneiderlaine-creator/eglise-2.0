'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,0.97)' : '#fff',
        boxShadow: scrolled ? '0 2px 12px rgba(184,134,11,0.12)' : '0 1px 0 #f0e2c5',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.25s ease'
      }}
    >
      <div
        className="container-x"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.85rem 1.25rem',
          position: 'relative'
        }}
      >
        {/* Logo */}
        <Link href="/" onClick={close} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #b8860b, #d4a33a)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 22,
              fontWeight: 700
            }}
          >
            G
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', fontWeight: 600, color: '#1e2a2f' }}>
              La Grâce
            </span>
            <span style={{ fontSize: '0.72rem', color: '#3e2c22' }}>par la Foi en Christ</span>
          </div>
        </Link>

        {/* Burger */}
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
          <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
        </button>

        {/* Nav links */}
        <nav
          className={`nav-links ${open ? 'open' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
        >
          <Link href="/" onClick={close} className="nav-link">Accueil</Link>
          <Link href="/membres" onClick={close} className="nav-link">Membres</Link>
          <Link href="/video" onClick={close} className="nav-link">Vidéos</Link>
          <Link href="/#evenements" onClick={close} className="nav-link">Événements</Link>
          <Link href="/#dons" onClick={close} className="nav-link">Dons</Link>
          <Link href="/#contact" onClick={close} className="nav-link">Contact</Link>
          <Link href="/admin" onClick={close} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            <i className="fa-solid fa-lock" /> Admin
          </Link>
        </nav>
      </div>

      <style jsx>{`
        .nav-link {
          color: #1e2a2f;
          font-weight: 500;
          font-size: 0.95rem;
          position: relative;
        }
        .nav-link:hover { color: #b8860b; }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -4px;
          height: 2px;
          background: linear-gradient(135deg, #b8860b, #d4a33a);
          transform: scaleX(0);
          transition: transform 0.25s ease;
        }
        .nav-link:hover::after { transform: scaleX(1); }
      `}</style>
    </header>
  );
}
