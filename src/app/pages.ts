// Canonical page order for the guide — drives the nav and the prev/next
// footer links. Each route maps to a component in routes.tsx.
export interface PageEntry {
  path: string
  navKey: string
}

export const PAGES: PageEntry[] = [
  { path: '/', navKey: 'Help_Nav_Home' },
  { path: '/getting-started', navKey: 'Help_Nav_Getting' },
  { path: '/prayer-times', navKey: 'Help_Nav_Prayer' },
  { path: '/quran', navKey: 'Help_Nav_Quran' },
  { path: '/adhkar', navKey: 'Help_Nav_Adhkar' },
  { path: '/qibla-tasbih', navKey: 'Help_Nav_Qibla' },
  { path: '/premium', navKey: 'Help_Nav_Premium' },
]
