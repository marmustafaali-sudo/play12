import type { Language } from '../types';

const LANG_KEY = 'play12_lang_v1';

export function getTodayUtcKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('en')) {
      return 'en';
    }
  } catch {
    // ignore storage errors
  }
  return 'tr';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore storage errors
  }
}
