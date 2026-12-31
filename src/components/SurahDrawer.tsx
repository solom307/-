import React, { useState, useMemo } from 'react';
import { Surah } from '../types/quran';
import { JUZ_LIST } from '../data/juzData';
import { getPageStart } from '../utils/pageMap';
import { Search, X, Layers, BookOpen, ArrowLeft } from 'lucide-react';

interface SurahDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  surahs: Surah[];
  currentSurahNumber: number;
  onSelectSurah: (surahNumber: number, targetAyah?: number) => void;
  onOpenSearch?: () => void;
  onOpenDua?: () => void;
  onOpenBookmarks?: () => void;
  bookmarksCount?: number;
}

export const SurahDrawer: React.FC<SurahDrawerProps> = ({
  isOpen,
  onClose,
  surahs,
  currentSurahNumber,
  onSelectSurah,
  onOpenSearch,
  onOpenDua,
  onOpenBookmarks,
  bookmarksCount = 0,
}) => {
  const [tab, setTab] = useState<'surahs' | 'juz' | 'pages'>('surahs');
  const [searchQuery, setSearchQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<'all' | 'Meccan' | 'Medinan'>('all');
  const [pageInput, setPageInput] = useState('');

  // Normalize Arabic text for forgiving search (handles alif variants, ta marbuta, etc.)
  const normalizeArabic = (text: string) => {
    return text
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u065F\u0670]/g, '') // remove tashkeel
      .toLowerCase()
      .trim();
  };

  const filteredSurahs = useMemo(() => {
    const q = normalizeArabic(searchQuery);
    return surahs.filter((s) => {
      const matchRevelation =
        revelationFilter === 'all' || s.revelationType === revelationFilter;
      if (!matchRevelation) return false;

      if (!q) return true;

      const normName = normalizeArabic(s.name);
      const normEnglish = s.englishName.toLowerCase();
      const numMatch = s.number.toString() === q;

      return normName.includes(q) || normEnglish.includes(q) || numMatch;
    });
  }, [surahs, searchQuery, revelationFilter]);

  const filteredJuz = useMemo(() => {
    if (!searchQuery) return JUZ_LIST;
    const q = normalizeArabic(searchQuery);
    return JUZ_LIST.filter((j) => {
      const normName = normalizeArabic(j.name);
      const normSurah = normalizeArabic(j.surahName);
      const normSnippet = normalizeArabic(j.startTextSnippet);
      const numMatch = j.number.toString() === q;
      return (
        normName.includes(q) ||
        normSurah.includes(q) ||
        normSnippet.includes(q) ||
        numMatch
      );
    });
  }, [searchQuery]);

  const handlePageJump = (page: number) => {
    if (page >= 1 && page <= 604) {
      const info = getPageStart(page);
      onSelectSurah(info.surahNumber, info.ayahNumber);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-start bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-md h-full bg-white dark:bg-stone-900 border-l border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold text-lg">فهرس القرآن الكريم</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن سورة أو رقمها أو جزء..."
              className="w-full pl-9 pr-10 py-2 text-sm rounded-xl bg-stone-100 dark:bg-stone-800 border-none text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick shortcuts to Ayah Search, Dua, and Bookmarks */}
          <div className="grid grid-cols-3 gap-2 mt-2.5">
            {onOpenSearch && (
              <button
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 text-xs font-semibold transition truncate"
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">بحث الآيات</span>
              </button>
            )}
            {onOpenBookmarks && (
              <button
                onClick={() => {
                  onClose();
                  onOpenBookmarks();
                }}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-800 dark:text-amber-300 text-xs font-semibold transition truncate"
              >
                <span className="truncate">الإشارات</span>
                {bookmarksCount > 0 && (
                  <span className="text-[10px] bg-amber-500 text-white px-1.5 rounded-full font-bold">
                    {bookmarksCount.toLocaleString('ar-EG')}
                  </span>
                )}
              </button>
            )}
            {onOpenDua && (
              <button
                onClick={() => {
                  onClose();
                  onOpenDua();
                }}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-750 text-stone-700 dark:text-stone-300 text-xs font-semibold transition truncate"
              >
                <span className="truncate">دعاء الختم</span>
              </button>
            )}
          </div>

          {/* Mode Tabs (Surahs / Juz / Pages) */}
          <div className="flex items-center gap-1.5 mt-2.5 p-1 bg-stone-100 dark:bg-stone-800/80 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setTab('surahs')}
              className={`flex-1 py-1.5 rounded-lg transition ${
                tab === 'surahs'
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              السور ({surahs.length.toLocaleString('ar-EG')})
            </button>
            <button
              onClick={() => setTab('juz')}
              className={`flex-1 py-1.5 rounded-lg transition ${
                tab === 'juz'
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              الأجزاء (٣٠)
            </button>
            <button
              onClick={() => setTab('pages')}
              className={`flex-1 py-1.5 rounded-lg transition ${
                tab === 'pages'
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              الصفحات (٦٠٤)
            </button>
          </div>

          {/* Revelation Filter (when in surahs tab) */}
          {tab === 'surahs' && (
            <div className="flex items-center gap-2 mt-2.5 text-xs text-stone-500">
              <span className="text-[11px]">التصنيف:</span>
              <button
                onClick={() => setRevelationFilter('all')}
                className={`px-2 py-0.5 rounded-md transition ${
                  revelationFilter === 'all'
                    ? 'font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                الكل
              </button>
              <button
                onClick={() => setRevelationFilter('Meccan')}
                className={`px-2 py-0.5 rounded-md transition ${
                  revelationFilter === 'Meccan'
                    ? 'font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                مكية
              </button>
              <button
                onClick={() => setRevelationFilter('Medinan')}
                className={`px-2 py-0.5 rounded-md transition ${
                  revelationFilter === 'Medinan'
                    ? 'font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                مدنية
              </button>
            </div>
          )}
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-3 divide-y divide-stone-100 dark:divide-stone-800/60">
          {tab === 'surahs' ? (
            filteredSurahs.length === 0 ? (
              <div className="text-center py-12 text-sm text-stone-500">
                لا توجد سورة تطابق بحثك
              </div>
            ) : (
              filteredSurahs.map((surah) => {
                const isCurrent = surah.number === currentSurahNumber;
                return (
                  <button
                    key={surah.number}
                    onClick={() => {
                      onSelectSurah(surah.number);
                      onClose();
                    }}
                    className={`w-full text-right p-3 rounded-xl flex items-center justify-between transition group ${
                      isCurrent
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-semibold'
                        : 'hover:bg-stone-50 dark:hover:bg-stone-800/50 text-stone-800 dark:text-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0 border ${
                          isCurrent
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-stone-700'
                        }`}
                      >
                        {surah.number.toLocaleString('ar-EG')}
                      </div>
                      <div>
                        <div className="font-bold text-base font-arabic leading-tight">
                          {surah.name}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          <span>{surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}</span>
                          <span>·</span>
                          <span>{surah.numberOfAyahs.toLocaleString('ar-EG')} آية</span>
                          <span>·</span>
                          <span>الصفحة {surah.page.toLocaleString('ar-EG')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-left font-sans text-xs text-stone-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                      {surah.englishName}
                    </div>
                  </button>
                );
              })
            )
          ) : tab === 'juz' ? (
            filteredJuz.map((j) => (
              <button
                key={j.number}
                onClick={() => {
                  onSelectSurah(j.surahNumber, j.ayahNumber);
                  onClose();
                }}
                className="w-full text-right p-3 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800/50 transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {j.number.toLocaleString('ar-EG')}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-stone-900 dark:text-stone-100">
                      {j.name}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      يبدأ من سورة {j.surahName} (الآية {j.ayahNumber.toLocaleString('ar-EG')})
                    </div>
                    <p className="font-quran text-xs text-stone-600 dark:text-stone-400 mt-1 line-clamp-1">
                      {j.startTextSnippet}
                    </p>
                  </div>
                </div>
                <Layers className="w-4 h-4 text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition shrink-0" />
              </button>
            ))
          ) : (
            /* Pages Tab (1 to 604) */
            <div className="space-y-4 py-2">
              {/* Quick jump to page input */}
              <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-850/60 border border-stone-200 dark:border-stone-800">
                <span className="text-xs font-bold text-stone-800 dark:text-stone-200 block mb-2">
                  الانتقال المباشر لرقم الصفحة (1 - 604):
                </span>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const p = parseInt(pageInput, 10);
                    if (!isNaN(p)) handlePageJump(p);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="number"
                    min="1"
                    max="604"
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    placeholder="رقم الصفحة..."
                    className="flex-1 px-3 py-2 text-sm rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition flex items-center gap-1"
                  >
                    <span>انتقال</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>

              {/* Popular landmarks pages */}
              <div>
                <span className="text-xs font-bold text-stone-500 dark:text-stone-400 block mb-2 px-1">
                  صفحات شائعة وبدايات الأجزاء:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { page: 1, title: 'صفحة 1 (الفاتحة)' },
                    { page: 2, title: 'صفحة 2 (البقرة)' },
                    { page: 50, title: 'صفحة 50 (آل عمران)' },
                    { page: 77, title: 'صفحة 77 (النساء)' },
                    { page: 106, title: 'صفحة 106 (المائدة)' },
                    { page: 293, title: 'صفحة 293 (الكهف)' },
                    { page: 440, title: 'صفحة 440 (يس)' },
                    { page: 562, title: 'صفحة 562 (الملك)' },
                    { page: 582, title: 'صفحة 582 (جزء عم)' },
                    { page: 604, title: 'صفحة 604 (الإخلاص والمعوذتين)' },
                  ].map((item) => (
                    <button
                      key={item.page}
                      onClick={() => handlePageJump(item.page)}
                      className="p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-emerald-600 bg-stone-50/50 dark:bg-stone-850/40 text-right font-medium text-stone-800 dark:text-stone-200 hover:text-emerald-700 transition"
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
