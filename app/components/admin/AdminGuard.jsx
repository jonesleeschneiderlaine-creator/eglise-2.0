'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { useAppData } from '../../hooks/AppDataContext.jsx';

export default function AdminGuard({ children }) {
  const { auth, hydrated } = useAppData();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !auth) router.push('/admin/login');
  }, [auth, hydrated, router]);

  if (!hydrated) {
    return (
      <div className="container-x section" style={{ textAlign: 'center' }}>
        <p>Chargement…</p>
      </div>
    );
  }
  if (!auth) {
    return (
      <div className="container-x section" style={{ textAlign: 'center' }}>
        <p>Redirection vers la page de connexion…</p>
        <Link href="/admin/login" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          <i className="fa-solid fa-right-to-bracket" /> Se connecter
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
