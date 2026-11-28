import { useLayoutEffect } from 'react';
import { clinicConfig } from '../config/clinicConfig';

export function useClinicTheme(): void {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const { theme } = clinicConfig;

    root.style.setProperty('--color-brand', theme.primary);
    root.style.setProperty('--color-brand-dark', theme.primaryDark);
    root.style.setProperty('--color-brand-deep', theme.primaryDeep);
    root.style.setProperty('--color-accent', theme.accent);
    root.style.setProperty('--color-brand-soft', theme.soft);
    root.style.setProperty('--color-ink', theme.ink);
    root.style.setProperty('--color-body', theme.body);
    root.style.setProperty('--color-muted', theme.muted);
    root.style.setProperty('--color-canvas', theme.canvas);
    root.style.setProperty('--color-surface', theme.surface);
    root.style.setProperty('--color-line', theme.line);
    root.style.setProperty('--color-star', theme.star);
    root.style.colorScheme = 'light';
  }, []);
}
