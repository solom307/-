export interface JuzItem {
  number: number;
  name: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  startTextSnippet: string;
}

export const JUZ_LIST: JuzItem[] = [
  { number: 1, name: 'الجزء الأول', surahNumber: 1, surahName: 'الفاتحة', ayahNumber: 1, startTextSnippet: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ' },
  { number: 2, name: 'الجزء الثاني', surahNumber: 2, surahName: 'البقرة', ayahNumber: 142, startTextSnippet: 'سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ' },
  { number: 3, name: 'الجزء الثالث', surahNumber: 2, surahName: 'البقرة', ayahNumber: 253, startTextSnippet: 'تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ' },
  { number: 4, name: 'الجزء الرابع', surahNumber: 3, surahName: 'آل عمران', ayahNumber: 93, startTextSnippet: 'لَنْ تَنَالُوا الْبِرَّ حَتَّى تُنْفِقُوا' },
  { number: 5, name: 'الجزء الخامس', surahNumber: 4, surahName: 'النساء', ayahNumber: 24, startTextSnippet: 'وَالْمُحْصَنَاتُ مِنَ النِّسَاءِ' },
  { number: 6, name: 'الجزء السادس', surahNumber: 4, surahName: 'النساء', ayahNumber: 148, startTextSnippet: 'لَا يُحِبُّ اللَّهُ الْجَهْرَ بِالسُّوءِ' },
  { number: 7, name: 'الجزء السابع', surahNumber: 5, surahName: 'المائدة', ayahNumber: 82, startTextSnippet: 'لَتَجِدَنَّ أَشَدَّ النَّاسِ عَدَاوَةً' },
  { number: 8, name: 'الجزء الثامن', surahNumber: 6, surahName: 'الأنعام', ayahNumber: 111, startTextSnippet: 'وَلَوْ أَنَّنَا نَزَّلْنَا إِلَيْهِمُ الْمَلَائِكَةَ' },
  { number: 9, name: 'الجزء التاسع', surahNumber: 7, surahName: 'الأعراف', ayahNumber: 88, startTextSnippet: 'قَالَ الْمَلَأُ الَّذِينَ اسْتَكْبَرُوا' },
  { number: 10, name: 'الجزء العاشر', surahNumber: 8, surahName: 'الأنفال', ayahNumber: 41, startTextSnippet: 'وَاعْلَمُوا أَنَّمَا غَنِمْتُمْ مِنْ شَيْءٍ' },
  { number: 11, name: 'الجزء الحادي عشر', surahNumber: 9, surahName: 'التوبة', ayahNumber: 93, startTextSnippet: 'إِنَّمَا السَّبِيلُ عَلَى الَّذِينَ يَسْتَأْذِنُونَكَ' },
  { number: 12, name: 'الجزء الثاني عشر', surahNumber: 11, surahName: 'هود', ayahNumber: 6, startTextSnippet: 'وَمَا مِنْ دَابَّةٍ فِي الْأَرْضِ' },
  { number: 13, name: 'الجزء الثالث عشر', surahNumber: 12, surahName: 'يوسف', ayahNumber: 53, startTextSnippet: 'وَمَا أُبَرِّئُ نَفْسِي إِنَّ النَّفْسَ لَأَمَّارَةٌ' },
  { number: 14, name: 'الجزء الرابع عشر', surahNumber: 15, surahName: 'الحجر', ayahNumber: 1, startTextSnippet: 'رُبَمَا يَوَدُّ الَّذِينَ كَفَرُوا' },
  { number: 15, name: 'الجزء الخامس عشر', surahNumber: 17, surahName: 'الإسراء', ayahNumber: 1, startTextSnippet: 'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ' },
  { number: 16, name: 'الجزء السادس عشر', surahNumber: 18, surahName: 'الكهف', ayahNumber: 75, startTextSnippet: 'قَالَ أَلَمْ أَقُلْ لَكَ إِنَّكَ لَنْ تَسْتَطِيعَ' },
  { number: 17, name: 'الجزء السابع عشر', surahNumber: 21, surahName: 'الأنبياء', ayahNumber: 1, startTextSnippet: 'اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ' },
  { number: 18, name: 'الجزء الثامن عشر', surahNumber: 23, surahName: 'المؤمنون', ayahNumber: 1, startTextSnippet: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ' },
  { number: 19, name: 'الجزء التاسع عشر', surahNumber: 25, surahName: 'الفرقان', ayahNumber: 21, startTextSnippet: 'وَقَالَ الَّذِينَ لَا يَرْجُونَ لِقَاءَنَا' },
  { number: 20, name: 'الجزء العشرون', surahNumber: 27, surahName: 'النمل', ayahNumber: 56, startTextSnippet: 'فَمَا كَانَ جَوَابَ قَوْمِهِ إِلَّا أَنْ قَالُوا' },
  { number: 21, name: 'الجزء الحادي والعشرون', surahNumber: 29, surahName: 'العنكبوت', ayahNumber: 46, startTextSnippet: 'وَلَا تُجَادِلُوا أَهْلَ الْكِتَابِ' },
  { number: 22, name: 'الجزء الثاني والعشرون', surahNumber: 33, surahName: 'الأحزاب', ayahNumber: 31, startTextSnippet: 'وَمَنْ يَقْنُتْ مِنْكُنَّ لِلَّهِ وَرَسُولِهِ' },
  { number: 23, name: 'الجزء الثالث والعشرون', surahNumber: 36, surahName: 'يس', ayahNumber: 28, startTextSnippet: 'وَمَا أَنْزَلْنَا عَلَىٰ قَوْمِهِ مِنْ بَعْدِهِ' },
  { number: 24, name: 'الجزء الرابع والعشرون', surahNumber: 39, surahName: 'الزمر', ayahNumber: 32, startTextSnippet: 'فَمَنْ أَظْلَمُ مِمَّنْ كَذَبَ عَلَى اللَّهِ' },
  { number: 25, name: 'الجزء الخامس والعشرون', surahNumber: 41, surahName: 'فصلت', ayahNumber: 47, startTextSnippet: 'إِلَيْهِ يُرَدُّ عِلْمُ السَّاعَةِ' },
  { number: 26, name: 'الجزء السادس والعشرون', surahNumber: 46, surahName: 'الأحقاف', ayahNumber: 1, startTextSnippet: 'حم * تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ' },
  { number: 27, name: 'الجزء السابع والعشرون', surahNumber: 51, surahName: 'الذاريات', ayahNumber: 31, startTextSnippet: 'قَالَ فَمَا خَطْبُكُمْ أَيُّهَا الْمُرْسَلُونَ' },
  { number: 28, name: 'الجزء الثامن والعشرون', surahNumber: 58, surahName: 'المجادلة', ayahNumber: 1, startTextSnippet: 'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ' },
  { number: 29, name: 'الجزء التاسع والعشرون', surahNumber: 67, surahName: 'الملك', ayahNumber: 1, startTextSnippet: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ' },
  { number: 30, name: 'الجزء الثلاثون (عمّ)', surahNumber: 78, surahName: 'النبأ', ayahNumber: 1, startTextSnippet: 'عَمَّ يَتَسَاءَلُونَ * عَنِ النَّبَإِ الْعَظِيمِ' },
];
