import type { ImageMetadata } from 'astro';
// Portraits share one framing (4:5, head and shoulders, eyes at about a third) and a light, common grade.
// They are cropped from the originals kept alongside (ferrini-front.png, giordana-front.png, maraldi-long.jpg).
import ferriniPortrait from '@/assets/images/luca-ferrini-portrait.jpg';
import ferriniLong from '@/assets/images/ferrini-long.png';
import giordanaPortrait from '@/assets/images/giordana-pasini-portrait.jpg';
import giordanaLong from '@/assets/images/giordana-long.png';
import maraldiPortrait from '@/assets/images/vanessa-maraldi-portrait.jpg';
import maraldiFull from '@/assets/images/vanessa-maraldi-full.jpg';
import { getTranslations, type Language } from '@/i18n';

export const memberIds = ['luca-ferrini', 'giordana-pasini', 'vanessa-maraldi'] as const;
export type MemberId = (typeof memberIds)[number];

const images: Record<MemberId, { portrait: ImageMetadata; full: ImageMetadata }> = {
  'luca-ferrini': { portrait: ferriniPortrait, full: ferriniLong },
  'giordana-pasini': { portrait: giordanaPortrait, full: giordanaLong },
  'vanessa-maraldi': { portrait: maraldiPortrait, full: maraldiFull },
};

export interface Member {
  id: MemberId;
  name: string;
  email: string;
  title: string;
  bio: string;
  seo: string;
  fullBio: string;
  publications?: string[];
  reports?: string[];
  specializations?: string[];
  portrait: ImageMetadata;
  full: ImageMetadata;
}

export function getMember(lang: Language, id: MemberId): Member {
  const t = getTranslations(lang);
  return { id, ...t.team.members[id], ...images[id] };
}

export function getTeam(lang: Language): Member[] {
  return memberIds.map(id => getMember(lang, id));
}
