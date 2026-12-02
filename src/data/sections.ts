// Single source of truth for nav links and section ids.
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'team', label: 'Team' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']
