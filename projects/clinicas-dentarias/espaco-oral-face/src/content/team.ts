import anne from '@/assets/team/anne.webp';
import beatriz from '@/assets/team/beatriz.webp';
import diogo from '@/assets/team/diogo.webp';
import elena from '@/assets/team/elena.webp';
import karyne from '@/assets/team/karyne.webp';
import mafalda from '@/assets/team/mafalda.webp';
import maycon from '@/assets/team/maycon.webp';
import patricia from '@/assets/team/patricia.webp';

// Names, photos and OMD licence numbers as published on the clinic's previous website.
// Roles and areas live in i18n: team:members.<id>.
// [PLACEHOLDER: autorização da equipa para usar nomes e fotos no site novo]
export const dentists = [
  { id: 'maycon', name: 'Dr. Maycon Braz Fabricante', photo: maycon, licence: '12337' },
  { id: 'karyne', name: 'Dra. Karyne Reis Pereira Fabricante', photo: karyne, licence: '12314' },
  { id: 'patricia', name: 'Dra. Patrícia Filipe', photo: patricia, licence: '11971' },
  { id: 'diogo', name: 'Dr. Diogo Silva', photo: diogo, licence: '15566' },
  { id: 'mafalda', name: 'Dra. Mafalda Carvalho', photo: mafalda, licence: '16205' },
] as const;

export const staff = [
  { id: 'anne', name: 'Anne Roza', photo: anne },
  { id: 'elena', name: 'Elena Pugaciov', photo: elena },
  { id: 'beatriz', name: 'Beatriz Roza', photo: beatriz },
] as const;
