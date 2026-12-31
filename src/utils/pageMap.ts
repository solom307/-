import rawQuranData from '../data/quran.json';
import { Surah } from '../types/quran';

const surahs = rawQuranData as unknown as Surah[];

export interface PageInfo {
  pageNumber: number;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
}

// Pre-build 1..604 pages lookup
const PAGE_START_MAP: Record<number, PageInfo> = {};

for (const surah of surahs) {
  for (const ayah of surah.ayahs) {
    if (!PAGE_START_MAP[ayah.page]) {
      PAGE_START_MAP[ayah.page] = {
        pageNumber: ayah.page,
        surahNumber: surah.number,
        surahName: surah.name,
        ayahNumber: ayah.numberInSurah,
      };
    }
  }
}

export function getPageStart(pageNumber: number): PageInfo {
  const p = Math.max(1, Math.min(604, pageNumber));
  return PAGE_START_MAP[p] || {
    pageNumber: 1,
    surahNumber: 1,
    surahName: 'سورة الفاتحة',
    ayahNumber: 1,
  };
}

export function getAyahPage(surahNumber: number, ayahNumber: number): number {
  const surah = surahs.find((s) => s.number === surahNumber);
  if (!surah) return 1;
  const ayah = surah.ayahs.find((a) => a.numberInSurah === ayahNumber);
  return ayah ? ayah.page : surah.page || 1;
}
