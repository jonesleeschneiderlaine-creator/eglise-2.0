// Wrapper localStorage safe (SSR friendly)
export function lsGet(key, fallback = null) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('lsGet error', key, e);
    return fallback;
  }
}

export function lsSet(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('lsSet error', key, e);
  }
}

export function lsRemove(key) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(key);
}

// Génère un id unique
export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
