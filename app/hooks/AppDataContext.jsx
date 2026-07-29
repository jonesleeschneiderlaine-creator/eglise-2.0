'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { defaultEvents } from '../data/defaultEvents';
import { defaultMembers } from '../data/defaultMembers';
import { defaultQuizzes, defaultQuizScores } from '../data/defaultQuizzes';
import { lsGet, lsSet } from '../utils/localStorage';

const AppDataContext = createContext(null);

const KEYS = {
  events: 'eglise_events',
  members: 'eglise_members',
  quizzes: 'eglise_quizzes',
  scores: 'eglise_scores',
  auth: 'eglise_auth',
  user: 'eglise_user'  // Nouvelle clé pour stocker l'utilisateur
};

// Comptes par défaut
const USERS = [
  { username: 'admin', password: 'eglise123!', role: 'admin' },
  { username: 'membre', password: 'membre123!', role: 'membre' }
];

export function AppDataProvider({ children }) {
  const [events, setEvents] = useState(defaultEvents);
  const [members, setMembers] = useState(defaultMembers);
  const [quizzes, setQuizzes] = useState(defaultQuizzes);
  const [scores, setScores] = useState(defaultQuizScores);
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);  // Stocke l'utilisateur connecté
  const [hydrated, setHydrated] = useState(false);

  // Hydratation depuis localStorage
  useEffect(() => {
    setEvents(lsGet(KEYS.events, defaultEvents));
    setMembers(lsGet(KEYS.members, defaultMembers));
    setQuizzes(lsGet(KEYS.quizzes, defaultQuizzes));
    setScores(lsGet(KEYS.scores, defaultQuizScores));
    setAuth(lsGet(KEYS.auth, false));
    setUser(lsGet(KEYS.user, null));
    setHydrated(true);
  }, []);

  // Persistance
  useEffect(() => { if (hydrated) lsSet(KEYS.events, events); }, [events, hydrated]);
  useEffect(() => { if (hydrated) lsSet(KEYS.members, members); }, [members, hydrated]);
  useEffect(() => { if (hydrated) lsSet(KEYS.quizzes, quizzes); }, [quizzes, hydrated]);
  useEffect(() => { if (hydrated) lsSet(KEYS.scores, scores); }, [scores, hydrated]);
  useEffect(() => { if (hydrated) lsSet(KEYS.auth, auth); }, [auth, hydrated]);
  useEffect(() => { if (hydrated) lsSet(KEYS.user, user); }, [user, hydrated]);

  // === EVENTS ===
  const addEvent = useCallback((event) => {
    const id = Math.max(0, ...events.map((e) => e.id)) + 1;
    setEvents((prev) => [...prev, { ...event, id }]);
  }, [events]);
  const updateEvent = useCallback((id, patch) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }, []);
  const deleteEvent = useCallback((id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // === MEMBERS ===
  const addMember = useCallback((m) => {
    const id = Math.max(0, ...members.map((x) => x.id)) + 1;
    setMembers((prev) => [...prev, { ...m, id, quiz_completed: m.quiz_completed || [] }]);
  }, [members]);
  const updateMember = useCallback((id, patch) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }, []);
  const deleteMember = useCallback((id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setScores((prev) => prev.filter((s) => s.membre_id !== id));
  }, []);

  // === QUIZZES ===
  const addQuiz = useCallback((q) => {
    const id = Math.max(0, ...quizzes.map((x) => x.id)) + 1;
    setQuizzes((prev) => [...prev, { ...q, id }]);
  }, [quizzes]);
  const updateQuiz = useCallback((id, patch) => {
    setQuizzes((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }, []);
  const deleteQuiz = useCallback((id) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
    setScores((prev) => prev.filter((s) => s.quiz_id !== id));
  }, []);

  // === SCORES ===
  const addScore = useCallback((s) => {
    const id = Math.max(0, ...scores.map((x) => x.id)) + 1;
    const scoreEntry = { ...s, id };
    setScores((prev) => [...prev, scoreEntry]);
    setMembers((prev) =>
      prev.map((m) =>
        m.id === s.membre_id
          ? { ...m, quiz_completed: Array.from(new Set([...(m.quiz_completed || []), s.quiz_id])) }
          : m
      )
    );
    return scoreEntry;
  }, [scores]);

  // === AUTH - MODIFIÉ ===
  const login = useCallback((username, password) => {
    const userFound = USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (userFound) {
      setAuth(true);
      setUser({ username: userFound.username, role: userFound.role });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setAuth(false);
    setUser(null);
    lsSet(KEYS.auth, false);
    lsSet(KEYS.user, null);
  }, []);

  const resetAll = useCallback(() => {
    setEvents(defaultEvents);
    setMembers(defaultMembers);
    setQuizzes(defaultQuizzes);
    setScores(defaultQuizScores);
  }, []);

  const value = {
    hydrated,
    events, addEvent, updateEvent, deleteEvent,
    members, addMember, updateMember, deleteMember,
    quizzes, addQuiz, updateQuiz, deleteQuiz,
    scores, addScore,
    auth, user, login, logout,
    resetAll
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}