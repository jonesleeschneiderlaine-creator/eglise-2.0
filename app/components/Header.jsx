'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAppData } from '../hooks/AppDataContext.jsx';

const NAV_LINKS = [
  { href: '/', label: 'Accueil', icon: 'fa-solid fa-house' },
  { href: '/#evenements', label: 'Événements', icon: 'fa-solid fa-calendar-days' },
  { href: '/#dons', label: 'Dons', icon: 'fa-solid fa-hand-holding-heart' },
  { href: '/#contact', label: 'Contact', icon: 'fa-solid fa-envelope' },
  { href: '/video', label: 'Vidéos', icon: 'fa-solid fa-video' },
  // { href: '/membres', label: 'Membres', icon: 'fa-solid fa-people-group' },
];

export default function Header() {
  const { auth, logout } = useAppData();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header" style={{ 
      background: '#fff', 
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '2px solid var(--color-border)'
    }}>
      <div className="container-x" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '0.75rem 1.25rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* LOGO */}
        <Link href="/" className="logo-link" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          textDecoration: 'none',
          flexShrink: 0
        }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              overflow: 'hidden',
              background: 'var(--gradient-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <img
              src="/images/logo.jpg"
              alt="Logo Mission Église de DIEU de la Grâce"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<span style="font-size: 24px; color: #fff;">✝</span>';
              }}
            />
          </div>
          <div>
            <h1 style={{ 
              fontSize: '1.1rem', 
              color: 'var(--color-gold)', 
              margin: 0, 
              lineHeight: 1.2,
              fontWeight: 700
            }}>
              Mission Église de DIEU de la Grâce
            </h1>
            <p style={{ 
              fontSize: '0.7rem', 
              color: 'var(--color-text-secondary)', 
              margin: 0,
              opacity: 0.8
            }}>
              par la Foi en Christ
            </p>
          </div>
        </Link>

        {/* Menu desktop */}
        <nav className="desktop-nav" style={{ 
          display: 'flex', 
          gap: '0.25rem', 
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{
                color: 'var(--color-text)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                padding: '0.5rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-gold)';
                e.currentTarget.style.background = 'rgba(184, 134, 11, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-text)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <i className={link.icon} style={{ fontSize: '0.85rem' }} />
              {link.label}
            </Link>
          ))}
          
          {auth ? (
            <>
              <Link
                href="/admin"
                className="btn btn-primary"
                style={{
                  padding: '0.4rem 1rem',
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  marginLeft: '0.25rem'
                }}
              >
                <i className="fa-solid fa-lock" /> Admin
              </Link>
              <button
                onClick={logout}
                className="btn btn-outline"
                style={{
                  padding: '0.4rem 1rem',
                  fontSize: '0.85rem',
                  borderColor: 'var(--color-error)',
                  color: 'var(--color-error)',
                  background: 'transparent',
                  cursor: 'pointer',
                  borderRadius: 'var(--radius-sm)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-error)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--color-error)';
                }}
              >
                <i className="fa-solid fa-right-from-bracket" /> Déconnexion
              </button>
            </>
          ) : (
            <Link
              href="/admin/login"
              className="btn btn-outline"
              style={{
                padding: '0.4rem 1rem',
                fontSize: '0.85rem',
                textDecoration: 'none',
                marginLeft: '0.25rem'
              }}
            >
              <i className="fa-solid fa-right-to-bracket" /> Connexion
            </Link>
          )}
        </nav>

        {/* Bouton burger mobile */}
        <button
          className="burger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            display: 'none',
            color: 'var(--color-gold)',
            padding: '0.5rem'
          }}
        >
          <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
        </button>
      </div>

      {/* Menu mobile */}
      <div 
        className={`mobile-nav ${menuOpen ? 'open' : ''}`} 
        style={{
          display: menuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          padding: '1rem 1.25rem',
          background: '#fff',
          borderTop: '1px solid var(--color-border)',
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          boxShadow: 'var(--shadow-md)',
          zIndex: 99
        }}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: '0.75rem 0',
              color: 'var(--color-text)',
              textDecoration: 'none',
              fontWeight: 500,
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}
            onClick={() => setMenuOpen(false)}
          >
            <i className={link.icon} style={{ color: 'var(--color-gold)', width: '20px' }} />
            {link.label}
          </Link>
        ))}
        {auth ? (
          <>
            <Link
              href="/admin"
              className="btn btn-primary"
              style={{
                padding: '0.6rem 1rem',
                fontSize: '0.9rem',
                textAlign: 'center',
                textDecoration: 'none',
                marginTop: '0.5rem'
              }}
              onClick={() => setMenuOpen(false)}
            >
              <i className="fa-solid fa-lock" /> Admin
            </Link>
            <button
              onClick={() => { logout(); setMenuOpen(false); }}
              className="btn btn-outline"
              style={{
                padding: '0.6rem 1rem',
                fontSize: '0.9rem',
                textAlign: 'center',
                marginTop: '0.5rem',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
                background: 'transparent',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <i className="fa-solid fa-right-from-bracket" /> Déconnexion
            </button>
          </>
        ) : (
          <Link
            href="/admin/login"
            className="btn btn-outline"
            style={{
              padding: '0.6rem 1rem',
              fontSize: '0.9rem',
              textAlign: 'center',
              textDecoration: 'none',
              marginTop: '0.5rem'
            }}
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa-solid fa-right-to-bracket" /> Connexion
          </Link>
        )}
      </div>

      {/* Styles CSS pour le responsive */}
      <style jsx>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .burger {
            display: block !important;
          }
          .mobile-nav {
            display: none !important;
          }
          .mobile-nav.open {
            display: flex !important;
          }
        }
        @media (min-width: 901px) {
          .mobile-nav {
            display: none !important;
          }
          .burger {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}