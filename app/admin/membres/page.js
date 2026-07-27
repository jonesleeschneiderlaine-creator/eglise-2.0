'use client';

import { useState, useMemo } from 'react';
import AdminGuard from '../../components/admin/AdminGuard';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../hooks/AppDataContext.jsx';

const ROLES = ['Membre', 'Diacre', 'Pasteur', 'Animateur', 'Responsable'];
const EMPTY = { nom: '', email: '', telephone: '', role: 'Membre', photo: '', date_inscription: new Date().toISOString().slice(0, 10), bio: '' };

export default function MembersAdmin() {
  return (
    <AdminGuard>
      <MembersContent />
    </AdminGuard>
  );
}

function MembersContent() {
  const { members, addMember, updateMember, deleteMember } = useAppData();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('Tous');

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchS = m.nom.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase());
      const matchR = filterRole === 'Tous' || m.role === filterRole;
      return matchS && matchR;
    });
  }, [members, search, filterRole]);

  const startNew = () => {
    setEditing(null);
    setForm(EMPTY);
    setShowForm(true);
  };

  const startEdit = (m) => {
    setEditing(m.id);
    setForm({ ...m });
    setShowForm(true);
  };

  const submit = (e) => {
    e.preventDefault();
    if (editing) updateMember(editing, form);
    else addMember(form);
    cancel();
  };

  const cancel = () => {
    setShowForm(false);
    setEditing(null);
    setForm(EMPTY);
  };

  const remove = (id) => {
    if (confirm('Supprimer ce membre ? Cette action supprimera aussi ses notes de quiz.')) deleteMember(id);
  };

  const exportCSV = () => {
    const header = ['ID', 'Nom', 'Email', 'Téléphone', 'Rôle', 'Date inscription'];
    const rows = filtered.map((m) => [
      m.id,
      `"${m.nom.replace(/"/g, '""')}"`,
      m.email,
      m.telephone || '',
      m.role,
      m.date_inscription || ''
    ]);
    const csv = [header, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `membres_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout
      title="Gestion des membres"
      subtitle="Ajoutez, modifiez ou supprimez des membres."
      action={
        <>
          <button onClick={exportCSV} className="btn btn-outline">
            <i className="fa-solid fa-file-csv" /> Export CSV
          </button>
          <button onClick={startNew} className="btn btn-primary">
            <i className="fa-solid fa-plus" /> Nouveau membre
          </button>
        </>
      }
    >
      {showForm && (
        <div className="card fade-in" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--color-gold)', marginBottom: '1rem' }}>
            <i className="fa-solid fa-user-plus" /> {editing ? 'Modifier le membre' : 'Nouveau membre'}
          </h3>
          <form onSubmit={submit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
              <div className="form-group">
                <label>Nom complet *</label>
                <input type="text" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Téléphone</label>
                <input type="tel" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Rôle *</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Date d'inscription</label>
                <input type="date" value={form.date_inscription} onChange={(e) => setForm({ ...form, date_inscription: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Photo (URL)</label>
                <input type="text" value={form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} placeholder="/images/membres/photo.jpg" />
              </div>
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea rows={2} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-primary">
                <i className="fa-solid fa-check" /> {editing ? 'Mettre à jour' : 'Créer'}
              </button>
              <button type="button" onClick={cancel} className="btn btn-ghost">Annuler</button>
            </div>
          </form>
        </div>
      )}

      {/* Recherche */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: '0.75rem', marginBottom: '1rem' }}>
        <input
          type="text" placeholder="🔍 Rechercher par nom ou email…"
          value={search} onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
        />
        <select
          value={filterRole} onChange={(e) => setFilterRole(e.target.value)}
          style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
        >
          <option>Tous</option>
          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-tertiary)' }}>
                <th style={th}>Membre</th>
                <th style={th}>Email</th>
                <th style={th}>Téléphone</th>
                <th style={th}>Rôle</th>
                <th style={th}>Inscription</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} style={{ borderTop: '1px solid var(--color-border)' }}>
                  <td style={td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div
                        style={{
                          width: 36, height: 36, borderRadius: '50%',
                          background: 'var(--gradient-gold)', color: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 13, fontWeight: 700
                        }}
                      >
                        {m.nom.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <strong>{m.nom}</strong>
                    </div>
                  </td>
                  <td style={td}>{m.email}</td>
                  <td style={td}>{m.telephone || '—'}</td>
                  <td style={td}><span className="badge badge-gold">{m.role}</span></td>
                  <td style={td}>{m.date_inscription || '—'}</td>
                  <td style={td}>
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      <button onClick={() => startEdit(m)} className="btn btn-ghost" style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }} title="Modifier">
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button onClick={() => remove(m.id)} className="btn btn-danger" style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }} title="Supprimer">
                        <i className="fa-solid fa-trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ ...td, textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
                    Aucun membre trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

const th = {
  padding: '0.85rem 1rem',
  textAlign: 'left',
  fontSize: '0.85rem',
  color: 'var(--color-text-secondary)',
  fontWeight: 600
};
const td = {
  padding: '0.85rem 1rem',
  fontSize: '0.9rem',
  color: 'var(--color-text)'
};
