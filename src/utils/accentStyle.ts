import type { CSSProperties } from 'react';

export interface AccentToken {
  color: string;
  rgb: string;
}

export function accentStyle(color: string, rgb: string): CSSProperties {
  return {
    '--accent': color,
    '--accent-rgb': rgb,
  } as CSSProperties;
}

export function getLanguageAccent(language: string | null): AccentToken {
  switch ((language || '').toLowerCase()) {
    case 'python':
      return { color: '#34D399', rgb: '52, 211, 153' };
    case 'typescript':
      return { color: '#2DD4BF', rgb: '45, 212, 191' };
    case 'javascript':
      return { color: '#FBBF24', rgb: '251, 191, 36' };
    case 'jupyter notebook':
      return { color: '#FB923C', rgb: '251, 146, 60' };
    case 'html':
      return { color: '#FB7185', rgb: '251, 113, 133' };
    default:
      return { color: '#2DD4BF', rgb: '45, 212, 191' };
  }
}
