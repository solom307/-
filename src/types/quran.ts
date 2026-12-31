export interface Ayah {
  number: number;
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
  sajda: boolean;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  page: number;
  juz: number;
  ayahs: Ayah[];
}

export interface Bookmark {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  ayahText: string;
  pageNumber: number;
  timestamp: number;
  note?: string;
}

export interface ReadingProgress {
  surahNumber: number;
  ayahNumber: number;
  pageNumber: number;
  updatedAt: number;
}

export type ThemeMode = 'light' | 'dark' | 'sepia';
export type ViewMode = 'mushaf' | 'verses';
