import type { resources } from '@/i18n/resources';
import woman1 from '@/assets/team/woman-1.svg';
import man1 from '@/assets/team/man-1.svg';
import woman2 from '@/assets/team/woman-2.svg';
import man2 from '@/assets/team/man-2.svg';
import woman3 from '@/assets/team/woman-3.svg';
import man3 from '@/assets/team/man-3.svg';
import type { TeamMember } from './types';

/** Ids that have role and qualifications in i18n. A member without them doesn't compile. */
export type TeamMemberId = keyof (typeof resources)['en']['team']['members'];

export type TeamMemberWithText = TeamMember & { id: TeamMemberId };

/**
 * The people shown on the Team page. Names and licence numbers are data, so they live here;
 * role and qualifications are text, so they live in i18n (team:members.<id>).
 *
 * MOCK: six placeholder people with illustrated avatars. Replace names, licence numbers and
 * photos with the real team (real photo = `photo` import from src/assets/team/).
 *
 * Health professionals: the licence number and issuing body are mandatory wherever a
 * professional is shown (ERS Regulamento n.º 1058/2016, art. 3.º 2 b). Show an OMD or
 * Ordem dos Médicos specialty only if the professional was actually granted it.
 */
export const team: readonly TeamMemberWithText[] = [
  {
    id: 'first',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '[PLACEHOLDER: n.º da cédula]',
    licenseBody: '[PLACEHOLDER: ordem]',
    photo: woman1,
  },
  {
    id: 'second',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '[PLACEHOLDER: n.º da cédula]',
    licenseBody: '[PLACEHOLDER: ordem]',
    photo: man1,
  },
  {
    id: 'third',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '[PLACEHOLDER: n.º da cédula]',
    licenseBody: '[PLACEHOLDER: ordem]',
    photo: woman2,
  },
  {
    id: 'fourth',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '[PLACEHOLDER: n.º da cédula]',
    licenseBody: '[PLACEHOLDER: ordem]',
    photo: man2,
  },
  {
    id: 'fifth',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '[PLACEHOLDER: n.º da cédula]',
    licenseBody: '[PLACEHOLDER: ordem]',
    photo: woman3,
  },
  {
    id: 'sixth',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '[PLACEHOLDER: n.º da cédula]',
    licenseBody: '[PLACEHOLDER: ordem]',
    photo: man3,
  },
];
