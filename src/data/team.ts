// To add a photo: drop it in src/assets/team/ and import it, e.g.
//   import tommyPhoto from '../assets/team/tommy.jpg'
// then set `photo: tommyPhoto`. Members without a photo show their initials.

export interface TeamMember {
  name: string
  role: string
  photo?: string
}

export const TEAM: TeamMember[] = [
  { name: 'Tommy N', role: 'Team Member' },
  { name: 'Amelie O', role: 'Team Member' },
  { name: 'Fernanda I', role: 'Team Member' },
  { name: 'Elline H', role: 'Team Member' },
]
