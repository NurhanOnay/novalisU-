export interface NavigationItem {
    label: string;
    path: string;
}

export const navigationItems: NavigationItem[] = [
    {
        label: 'Ana Sayfa',
        path: '/',
    },
    {
        label: 'Hizmetlerimiz',
        path: '/hizmetler',
    },
    {
        label: 'Hakkımızda',
        path: '/hakkimizda',
    },
    {
        label: 'Referanslar',
        path: '/referanslar',
    },
    {
        label: 'Blog',
        path: '/blog',
    },
    {
        label: 'İletişim',
        path: '/iletisim',
    },
];