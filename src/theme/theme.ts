export const theme = {
  colors: {
    // Dark theme with better accessibility (WCAG AA compliant)
    primary: '#818cf8',        // Lighter indigo for better contrast
    secondary: '#a78bfa',      // Lighter violet
    background: '#0f172a',     // Slate-900
    surface: '#1e293b',        // Slate-800
    surfaceVariant: '#334155', // Slate-700
    text: '#f1f5f9',          // Slate-100 - High contrast
    font: 'regular',
    textSecondary: '#cbd5e1',  // Slate-300 - Medium contrast
    border: '#475569',         // Slate-600
    error: '#f87171',         // Red-400
    success: '#4ade80',       // Green-400
    warning: '#fbbf24',       // Amber-400
    card: '#1e293b',          // Slate-800
    shadow: '#000000',
    disabled: '#64748b',      // Slate-500
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: '700' as const },
    h2: { fontSize: 24, fontWeight: '700' as const },
    h3: { fontSize: 20, fontWeight: '600' as const },
    body: { fontSize: 16, fontWeight: '400' as const },
    caption: { fontSize: 14, fontWeight: '400' as const },
  }
};

export type Theme = typeof theme;