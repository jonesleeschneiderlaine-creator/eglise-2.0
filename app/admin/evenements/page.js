'use client';

import { useState } from 'react';
import AdminGuard from '../../components/admin/AdminGuard';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../hooks/AppDataContext.jsx';

const EMPTY = { titre: '', description: '', date: '', heure: '', lieu: 'Bobin', statut: 'OUVERT' };

export default function EventsAdmin() {
  return (
    <AdminGuard>
      <EventsContent />
    </AdminGuard>
  );
}

function EventsContent() {
  const { events, addEvent, updateEvent, deleteEvent } = useAppData();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);

  const startNew = () => {
    setEditing(null);
    setForm(EMPTY);
    setShowForm(true);
  };

  const startEdit = (e) => {
    setEditing(e.id);
    setForm({ ...e });
    setShowForm(true);
  };

  const submit = (e) => {
    e.preventDefault();
    if (editing) updateEvent(editing, form);
    else addEvent(form);
    setShowForm(false);
    setEditing(null);
    setForm(EMPTY);
  };

  const cancel = () => {
    setShowForm(false);
    setEditing(null);
    setForm(EMPTY);
  };

  const remove = (id) => {
    if (confirm('Supprimer cet événement ?')) deleteEvent(id);
  };

  const toggleStatus = (e) => {
    updateEvent(e.id, { statut: e.statut === 'OUVERT' ? 'FERMÉ' : 'OUVERT' });
  };

  return (
    <AdminLayout
      title="Gestion des événements"
      subtitle="Créez, modifiez ou supprimez les événements de l'église."
      action={<button onClick={startNew} className="btn btn-primary"><i className="fa-solid fa-plus" /> Nouvel événement</button>}
    >
      {showForm && (
        <div className="card fade-in" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--color-gold)', marginBottom: '1rem' }}>
            <i className="fa-solid fa-calendar-plus" /> {editing ? 'Modifier l\'événement' : 'Nouvel événement'}
          </h3>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Titre *</label>
              <input
                type="text" required value={form.titre}
                onChange={(e) => setForm({ ...form, titre: e.target.value })}
                placeholder="Culte d'adoration dominical"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                rows={3} value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Description de l'événement"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date" required value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Heure *</label>
                <input
                  type="time" required value={form.heure}
                  onChange={(e) => setForm({ ...form, heure: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Lieu *</label>
                <select
                  value={form.lieu}
                  onChange={(e) => setForm({ ...form, lieu: e.target.value })}
                >
                  <option value="Bobin">Bobin</option>
                  <option value="Fortin">Fortin</option>
                </select>
              </div>
              <div className="form-group">
                <label>Statut *</label>
                <select
                  value={form.statut}
                  onChange={(e) => setForm({ ...form, statut: e.target.value })}
                >
                  <option value="OUVERT">OUVERT</option>
                  <option value="FERMÉ">FERMÉ</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.85rem' }}>
              <button type="submit" className="btn btn-primary">
                <i className="fa-solid fa-check" /> {editing ? 'Mettre à jour' : 'Créer'}
              </button>
              <button type="button" onClick={cancel} className="btn btn-ghost">
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
        {events
          .slice()
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .map((e) => (
            <div key={e.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                <span className="badge badge-gold"><i className="fa-solid fa-location-dot" /> {e.lieu}</span>
                <span className={`badge ${e.statut === 'OUVERT' ? 'badge-success' : 'badge-error'}`}>
                  {e.statut}
                </span>
              </div>
              <h3 style={{ color: 'var(--color-gold)' }}>{e.titre}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: '0.3rem' }}>{e.description}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                <i className="fa-regular fa-calendar" /> {new Date(e.date).toLocaleDateString('fr-FR')} à {e.heure}
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.85rem' }}>
                <button onClick={() => startEdit(e)} className="btn btn-ghost" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-pen" /> Modifier
                </button>
                <button onClick={() => toggleStatus(e)} className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-toggle-on" /> {e.statut === 'OUVERT' ? 'Fermer' : 'Ouvrir'}
                </button>
                <button onClick={() => remove(e.id)} className="btn btn-danger" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-trash" /> Supprimer
                </button>
              </div>
            </div>
          ))}
      </div>
    </AdminLayout>
  );
}
