// Thème et styles pour le mode enfant
// Design ludique, coloré et adapté aux enfants

export const KIDS_THEME = {
    colors: {
        primary: '#FF6B9D',      // Rose vif
        secondary: '#FFD93D',    // Jaune soleil
        success: '#6BCF7F',      // Vert pomme
        info: '#4ECDC4',         // Turquoise
        purple: '#A78BFA',       // Violet doux
        orange: '#FFA94D',       // Orange joyeux

        background: '#FFF9F0',   // Beige très clair
        backgroundDark: '#2D3748', // Dark mode enfant
        cardBg: '#FFFFFF',
        cardBgDark: '#374151',

        text: '#2D3748',
        textLight: '#718096',
        textDark: '#F7FAFC',
    },

    fonts: {
        titleSize: 24,
        subtitleSize: 18,
        bodySize: 16,
        smallSize: 14,

        titleWeight: '800' as const,
        boldWeight: '700' as const,
        normalWeight: '600' as const,
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
    },

    borderRadius: {
        sm: 12,
        md: 20,
        lg: 28,
        xl: 36,
        full: 9999,
    },

    shadows: {
        card: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 6,
        },
        button: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 4,
        },
    },
};

// Configurations des onglets en mode enfant
export const KIDS_TAB_CONFIG = {
    visible: ['dashboard', 'surahs', 'quran-quest', 'duas', 'profile'],
    hidden: ['messages', 'ai-coach', 'prayers'], // Cachés en mode enfant
    colors: {
        dashboard: '#FF6B9D',
        surahs: '#4ECDC4',
        'quran-quest': '#FFD93D',
        duas: '#A78BFA',
        profile: '#FFA94D',
    },
    icons: {
        dashboard: '🏠',
        surahs: '📖',
        'quran-quest': '🗺️',
        duas: '🤲',
        profile: '👤',
    },
};

// Emojis et stickers pour mode enfant
export const KIDS_EMOJIS = {
    rewards: ['⭐', '🌟', '✨', '🏆', '🎉', '🎊', '🎁', '💎'],
    encouragement: ['👍', '💪', '🚀', '🔥', '⚡', '💯', '🎯', '🏅'],
    activities: ['📖', '🕌', '🤲', '🗺️', '🎮', '🎨', '🎵', '🌈'],
    nature: ['🌙', '⭐', '☀️', '🌸', '🌺', '🦋', '🐝', '🌊'],
};

export const getKidsColor = (index: number) => {
    const colors = [
        KIDS_THEME.colors.primary,
        KIDS_THEME.colors.secondary,
        KIDS_THEME.colors.success,
        KIDS_THEME.colors.info,
        KIDS_THEME.colors.purple,
        KIDS_THEME.colors.orange,
    ];
    return colors[index % colors.length];
};
