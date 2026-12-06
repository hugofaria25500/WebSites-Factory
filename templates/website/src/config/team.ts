import type { resources } from '@/i18n/resources';
import type { TeamMember } from './types';

/** Ids that have role and qualifications in i18n. A member without them doesn't compile. */
export type TeamMemberId = keyof (typeof resources)['en']['team']['members'];

export type TeamMemberWithText = TeamMember & { id: TeamMemberId };

/**
 * The people shown on the Team page. Names and licence numbers are data, so they live here;
 * role and qualifications are text, so they live in i18n (team:members.<id>).
 *
 * Health professionals: the licence number and issuing body are mandatory wherever a
 * professional is shown (ERS Regulamento n.º 1058/2016, art. 3.º 2 b). Show an OMD or
 * Ordem dos Médicos specialty only if the professional was actually granted it.
 */
export const team: readonly TeamMemberWithText[] = [
  {
    id: 'first',
    name: '[PLACEHOLDER: nome do profissional]',
    licenseNumber: '00000',
    licenseBody: 'OMD',
    photo: '',
  },
  {
    id: 'second',
    name: '[PLACEHOLDER: nome do profissional]',
    photo: '',
  },
];
