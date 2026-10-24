// To add a photo: drop it in src/assets/team/ and import it, e.g.
//   import tommyPhoto from '../assets/team/tommy.jpg'
// then set `photo: tommyPhoto`. Members without a photo show their initials.

import ellinePhoto from '../assets/team/elline.jpg'
import ameliePhoto from '../assets/team/amelie.jpg'
import fernandaPhoto from '../assets/team/fernanda.jpg'
import tommyPhoto from '../assets/team/tommy.jpg'

export interface TeamMember {
  name: string
  role: string
  photo?: string
}

export const TEAM: TeamMember[] = [
  { name: 'Elline H', role: 'Project Manager', photo: ellinePhoto },
  { name: 'Amelie O', role: 'Designer', photo: ameliePhoto },
  { name: 'Fernanda I', role: 'Technical Product Manager', photo: fernandaPhoto },
  { name: 'Tommy N', role: 'Technical Product Manager', photo: tommyPhoto },
]
