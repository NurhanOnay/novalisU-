export const theme = {
    colors: {
        primary: '#17505F',
        primaryDark: '#0F3B48',
        primaryLight: '#6A99A2',

        secondary: '#93B9BB',
        secondaryLight: '#B9D2D3',

        background: '#FFFFFF',
        backgroundSoft: '#F4F8F8',
        backgroundMuted: '#E8F0F1',

        textPrimary: '#173E4A',
        textSecondary: '#497482',
        textMuted: '#718D96',
        textWhite: '#FFFFFF',

        border: '#D5E2E4',

        success: '#3A9C81',
        error: '#C75454',
        warning: '#D99B35',
    },

    shadows: {
        small: '0 4px 16px rgba(23, 80, 95, 0.08)',
        medium: '0 10px 30px rgba(23, 80, 95, 0.12)',
        large: '0 20px 50px rgba(23, 80, 95, 0.16)',
    },

    borderRadius: {
        small: '8px',
        medium: '14px',
        large: '24px',
        rounded: '999px',
    },

    container: {
        maxWidth: '1280px',
    },
} as const;

export type AppTheme = typeof theme;