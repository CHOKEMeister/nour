/**
 * 🎨 Nour - Système de Thème Unifié
 * Design tokens centralisés pour toute l'application
 */

import { Colors } from './Colors';

// Spacing scale (4px base)
export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    '4xl': 40,
    '5xl': 48,
} as const;

// Border radius scale
export const radius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    full: 9999,
} as const;

// Font sizes
export const fontSize = {
    xs: 11,
    sm: 13,
    md: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 40,
} as const;

// Font weights
export const fontWeight = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
};

// Shadow presets
export const shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    xl: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
    glow: (color: string) => ({
        shadowColor: color,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    }),
};

// Dark theme palette (default)
export const darkTheme = {
    background: '#0F172A',       // Slate 900
    backgroundAlt: '#1E293B',    // Slate 800
    surface: '#1E293B',          // Slate 800
    surfaceAlt: '#334155',       // Slate 700
    border: '#334155',           // Slate 700
    borderLight: 'rgba(255,255,255,0.1)',

    text: '#F8FAFC',             // Slate 50
    textSecondary: '#CBD5E1',    // Slate 300
    textMuted: '#94A3B8',        // Slate 400
    textDim: '#64748B',          // Slate 500

    primary: '#10B981',          // Emerald 500
    primaryDark: '#059669',      // Emerald 600
    primaryLight: '#34D399',     // Emerald 400
    primaryBg: 'rgba(16, 185, 129, 0.1)',
    primaryBorder: 'rgba(16, 185, 129, 0.3)',

    secondary: '#6366F1',        // Indigo 500
    accent: '#F59E0B',           // Amber 500
    error: '#EF4444',            // Red 500
    warning: '#F59E0B',          // Amber 500
    success: '#10B981',          // Emerald 500
    info: '#0EA5E9',             // Sky 500

    card: '#1E293B',
    cardBorder: '#334155',

    inputBg: 'rgba(255,255,255,0.05)',
    inputBorder: 'rgba(255,255,255,0.15)',
    inputText: '#F8FAFC',
    inputPlaceholder: '#64748B',

    overlay: 'rgba(0,0,0,0.5)',
    glass: 'rgba(255,255,255,0.05)',
};

// Light theme palette
export const lightTheme = {
    background: '#F8FAFC',
    backgroundAlt: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F1F5F9',
    border: '#E2E8F0',
    borderLight: 'rgba(0,0,0,0.05)',

    text: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#64748B',
    textDim: '#94A3B8',

    primary: '#10B981',
    primaryDark: '#059669',
    primaryLight: '#34D399',
    primaryBg: 'rgba(16, 185, 129, 0.1)',
    primaryBorder: 'rgba(16, 185, 129, 0.3)',

    secondary: '#6366F1',
    accent: '#F59E0B',
    error: '#EF4444',
    warning: '#F59E0B',
    success: '#10B981',
    info: '#0EA5E9',

    card: '#FFFFFF',
    cardBorder: '#E2E8F0',

    inputBg: '#FFFFFF',
    inputBorder: '#E2E8F0',
    inputText: '#1E293B',
    inputPlaceholder: '#94A3B8',

    overlay: 'rgba(0,0,0,0.3)',
    glass: 'rgba(255,255,255,0.8)',
};

// Accent theme variations (for Ramadan, etc.)
export const accentThemes = {
    default: { gradient: ['#10B981', '#059669'] as [string, string] },
    ramadan: { gradient: ['#8B5CF6', '#6D28D9'] as [string, string] },
    calm: { gradient: ['#0EA5E9', '#0284C7'] as [string, string] },
    energy: { gradient: ['#F59E0B', '#D97706'] as [string, string] },
    spirituality: { gradient: ['#6366F1', '#4F46E5'] as [string, string] },
};

export type ThemeColors = typeof darkTheme;

/**
 * Get the theme colors based on the current theme mode
 */
export function getThemeColors(theme: 'light' | 'dark' | 'system'): ThemeColors {
    // For system, default to dark (most users prefer dark for a spiritual app)
    if (theme === 'system' || theme === 'dark') return darkTheme;
    return lightTheme;
}

/**
 * Gradient colors for auth screens
 */
export const authGradient: [string, string] = ['#0F172A', '#1E293B'];

/**
 * Common animation durations
 */
export const animation = {
    fast: 150,
    normal: 300,
    slow: 500,
    entrance: 600,
};
