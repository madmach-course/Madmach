import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const KEY = 'theme';
const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches;
const stored = (): Theme | null => {
  try { const t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : null; } catch { return null; }
};

/** The effective theme (the one chosen with the toggle, else the system's), and a toggle that remembers the choice in this browser. */
export function useTheme(): { theme: Theme; toggle: () => void } {
  const [choice, setChoice] = useState<Theme | null>(stored);
  const [sysDark, setSysDark] = useState(systemDark);

  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSysDark(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme: Theme = choice ?? (sysDark ? 'dark' : 'light');

  useEffect(() => {
    const root = document.documentElement;
    if (choice) root.dataset.theme = choice; else delete root.dataset.theme;
    root.classList.toggle('sys-dark', !choice && sysDark);
  }, [choice, sysDark]);

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setChoice(next);
    try { localStorage.setItem(KEY, next); } catch { /* the choice just won't persist */ }
  }, [theme]);

  return { theme, toggle };
}
