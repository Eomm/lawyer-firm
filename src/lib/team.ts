import type { ImageMetadata } from 'astro';
import ferriniFront from '@/assets/images/ferrini-front.png';
import ferriniLong from '@/assets/images/ferrini-long.png';
import giordanaFront from '@/assets/images/giordana-front.png';
import giordanaLong from '@/assets/images/giordana-long.png';
import maraldiFront from '@/assets/images/maraldi-front.png';
import maraldiLong from '@/assets/images/maraldi-long.jpg';
import { getTranslations, type Language } from '@/i18n';

export const memberIds = ['luca-ferrini', 'giordana-pasini', 'vanessa-maraldi'] as const;
export type MemberId = (typeof memberIds)[number];

const images: Record<MemberId, { portrait: ImageMetadata; full: ImageMetadata }> = {
  'luca-ferrini': { portrait: ferriniFront, full: ferriniLong },
  'giordana-pasini': { portrait: giordanaFront, full: giordanaLong },
  'vanessa-maraldi': { portrait: maraldiFront, full: maraldiLong },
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
