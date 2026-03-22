// Couleurs et gradients pour les catégories de Duas
// Chaque catégorie a une identité visuelle unique

export interface CategoryColors {
    primary: string;
    secondary: string;
    gradient: string[];
    light: string; // Pour les backgrounds clairs
    dark: string;  // Pour le dark mode
}

export const DUA_CATEGORY_COLORS: Record<string, CategoryColors> = {
    'morning-evening': {
        primary: '#FBBF24',
        secondary: '#F59E0B',
        gradient: ['#FEF08A', '#FBBF24', '#F59E0B'],
        light: '#FEF3C7',
        dark: '#78350F'
    },
    'meals': {
        primary: '#14B8A6',
        secondary: '#0D9488',
        gradient: ['#99F6E4', '#14B8A6', '#0D9488'],
        light: '#CCFBF1',
        dark: '#134E4A'
    },
    'mosque': {
        primary: '#10B981',
        secondary: '#059669',
        gradient: ['#A7F3D0', '#10B981', '#059669'],
        light: '#D1FAE5',
        dark: '#064E3B'
    },
    'travel': {
        primary: '#0EA5E9',
        secondary: '#0284C7',
        gradient: ['#BAE6FD', '#0EA5E9', '#0284C7'],
        light: '#E0F2FE',
        dark: '#0C4A6E'
    },
    'family': {
        primary: '#F43F5E',
        secondary: '#E11D48',
        gradient: ['#FECDD3', '#F43F5E', '#E11D48'],
        light: '#FFE4E6',
        dark: '#881337'
    },
    'health': {
        primary: '#8B5CF6',
        secondary: '#7C3AED',
        gradient: ['#DDD6FE', '#8B5CF6', '#7C3AED'],
        light: '#EDE9FE',
        dark: '#5B21B6'
    },
    'protection': {
        primary: '#10B981',
        secondary: '#059669',
        gradient: ['#D1FAE5', '#10B981', '#059669'],
        light: '#ECFDF5',
        dark: '#064E3B'
    },
    'gratitude': {
        primary: '#F59E0B',
        secondary: '#D97706',
        gradient: ['#FED7AA', '#F59E0B', '#D97706'],
        light: '#FEF3C7',
        dark: '#78350F'
    },
    'sadness': {
        primary: '#818CF8',
        secondary: '#6366F1',
        gradient: ['#E0E7FF', '#818CF8', '#6366F1'],
        light: '#EEF2FF',
        dark: '#3730A3'
    },
    'love': {
        primary: '#EC4899',
        secondary: '#DB2777',
        gradient: ['#FBCFE8', '#EC4899', '#DB2777'],
        light: '#FCE7F3',
        dark: '#831843'
    },
    'sleep': {
        primary: '#8B5CF6',
        secondary: '#7C3AED',
        gradient: ['#DDD6FE', '#8B5CF6', '#7C3AED'],
        light: '#EDE9FE',
        dark: '#5B21B6'
    },
    'general': {
        primary: '#64748B',
        secondary: '#475569',
        gradient: ['#E2E8F0', '#64748B', '#475569'],
        light: '#F1F5F9',
        dark: '#1E293B'
    }
};

// Fonction helper pour obtenir les couleurs d'une catégorie
export const getCategoryColors = (categoryId: string): CategoryColors => {
    return DUA_CATEGORY_COLORS[categoryId] || DUA_CATEGORY_COLORS['general'];
};

// Fonds animés pour le mode immersif
export const IMMERSIVE_BACKGROUNDS = [
    {
        id: 'sky',
        name: 'Ciel étoilé',
        gradient: ['#0F172A', '#1E293B', '#334155'],
        animation: 'stars'
    },
    {
        id: 'sunrise',
        name: 'Lever du soleil',
        gradient: ['#FEF08A', '#FCA5A5', '#F472B6'],
        animation: 'glow'
    },
    {
        id: 'ocean',
        name: 'Océan',
        gradient: ['#0EA5E9', '#06B6D4', '#14B8A6'],
        animation: 'wave'
    },
    {
        id: 'forest',
        name: 'Forêt',
        gradient: ['#15803D', '#16A34A', '#22C55E'],
        animation: 'gentle'
    },
    {
        id: 'sunset',
        name: 'Coucher du soleil',
        gradient: ['#F59E0B', '#EF4444', '#8B5CF6'],
        animation: 'glow'
    }
];

export const getImmersiveBackground = (id: string) => {
    return IMMERSIVE_BACKGROUNDS.find(bg => bg.id === id) || IMMERSIVE_BACKGROUNDS[0];
};
