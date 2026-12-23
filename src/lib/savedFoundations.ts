const SAVED_STORAGE_KEY = 'edubridge_saved_foundations';

export function getSavedFoundationIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFoundationIds(ids: string[]): void {
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export function isFoundationSaved(id: string): boolean {
  return getSavedFoundationIds().includes(id);
}

export function toggleSavedFoundation(id: string): boolean {
  const current = getSavedFoundationIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  saveFoundationIds(next);
  return !exists;
}
