import 'server-only';

import type { MemberDto } from '@/api/tasks/types';
import type { UserDetailsDto } from '@/api/users/types';

import { systemPresetAvatarManifest } from '../avatars/preset-manifest';
import { endpoint } from '../http/response';
import { jobs, projectIds, teamAssignments } from './team-data';

export { projectIds, projectNames, teamAssignments, type TeamJob } from './team-data';

export const users: UserDetailsDto[] = teamAssignments.map((person, index) => ({
  id: person.id,
  name: person.name,
  initials: person.name
    .split(' ')
    .map((part) => part[0])
    .join(''),
  employeeNumber: `VD-${String(index + 1).padStart(4, '0')}`,
  jobTitle: jobs[person.job][0],
  department: jobs[person.job][1],
  gender: person.gender,
  workLocation: person.workLocation,
  phone: `+1 202 555 ${String(100 + index).padStart(4, '0')}`,
  email: `${person.name.toLowerCase().replaceAll(' ', '.')}@virgo.example`,
  avatarUrl: endpoint(`/avatars/${systemPresetAvatarManifest[person.id].apiId}.webp`),
  projects: person.projects.map((project) => projectIds[project]!),
  managedProjects:
    person.job === 'manager' ? person.projects.map((project) => projectIds[project]!) : [],
}));

export const members: MemberDto[] = users.map(({ id, name, initials, avatarUrl }) => ({
  id,
  name,
  initials,
  avatarUrl,
}));
