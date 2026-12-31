import React, { useState, useMemo } from 'react';
import { Surah, Bookmark, ReadingProgress } from '../types/quran';
import { Search, X, BookOpen, ChevronLeft, Sparkles, Bookmark as BookmarkIcon, Clock, ArrowLeft } from 'lucide-react';

interface AyahSearchResult {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  ayahText: string;
  juz: number;
  page: number;
  isBookmarked: boolean;
}

interface AyahSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  surahs: Surah[];
  bookmarks: Bookmark[];
  lastRead: ReadingProgress | null;
  onSelectAyah: (surahNumber: number, ayahNumber: number, openTafsir?: boolean) => void;
}

export const AyahSearchModal: React.FC<AyahSearchModalProps> = ({
  isOpen,
  onClose,
  surahs,
  bookmarks,
  lastRead,
  onSelectAyah,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>('all');
  const [query, setQuery] = useState('');

  // Quick lookup set for bookmarked ayahs
  const bookmarkKeysSet = useMemo(() => {
    const set = new Set<string>();
    bookmarks.forEach((b) => set.add(`${b.surahNumber}_${b.ayahNumber}`));
    return set;
  }, [bookmarks]);

  // Normalize Arabic text (remove tashkeel, unify alifs, ta marbuta, etc.)
  const normalizeArabic = (text: string): string => {
    return text
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '') // strip diacritics & quranic marks
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\s\u200B\uFEFF]+/g, ' ')
      .toLowerCase()
      .trim();
  };

  // Search results for all ayahs in the Quran
  const searchResults: AyahSearchResult[] = useMemo(() => {
    const q = normalizeArabic(query);
    if (!q || q.length < 2) return [];

    const results: AyahSearchResult[] = [];

    for (const surah of surahs) {
      for (const ayah of surah.ayahs) {
        const normAyah = normalizeArabic(ayah.text);
        if (normAyah.includes(q)) {
          const isBm = bookmarkKeysSet.has(`${surah.number}_${ayah.numberInSurah}`);
          results.push({
            surahNumber: surah.number,
            surahName: surah.name,
            ayahNumber: ayah.numberInSurah,
            ayahText: ayah.text,
            juz: ayah.juz,
            page: ayah.page,
            isBookmarked: isBm,
          });

          // Cap results at 120 for peak performance
          if (results.length >= 120) break;
        }
      }
      if (results.length >= 120) break;
    }

    return results;
  }, [query, surahs, bookmarkKeysSet]);

  // Filtered bookmarks if query is present in 'saved' tab
  const filteredBookmarks = useMemo(() => {
    const q = normalizeArabic(query);
    if (!q) return bookmarks;

    return bookmarks.filter((b) => {
      const normText = normalizeArabic(b.ayahText);
      const normSurah = normalizeArabic(b.surahName);
      const normNote = b.note ? normalizeArabic(b.note) : '';
      const numMatch = b.ayahNumber.toString() === q || b.pageNumber?.toString() === q;

      return normText.includes(q) || normSurah.includes(q) || normNote.includes(q) || numMatch;
    });
  }, [bookmarks, query]);

  const handleSelect = (surahNumber: number, ayahNumber: number, openTafsir = false) => {
    onSelectAyah(surahNumber, ayahNumber, openTafsir);
    onClose();
  };

  const highlightMatch = (text: string, search: string) => {
    const normSearch = normalizeArabic(search);
    if (!normSearch) return text;

    const words = text.split(' ');
    return words.map((w, idx) => {
      const normW = normalizeArabic(w);
      const isMatch = normW.includes(normSearch);
      return (
        <span
          key={idx}
          className={
            isMatch
              ? 'bg-amber-300 dark:bg-amber-600/60 text-stone-950 dark:text-amber-100 font-bold px-1 rounded-sm'
              : ''
          }
        >
          {w}{' '}
        </span>
      );
    });
  };

  const sampleSearches = [
    'الله نور السماوات',
    'إن مع العسر يسرا',
    'ألا بذكر الله تطمئن القلوب',
    'وجعلنا من الماء كل شيء حي',
    'اهدنا الصراط المستقيم',
    'قل هو الله أحد',
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs pt-10 sm:pt-16">
      <div 
        role="dialog"
        aria-label="البحث في آيات القرآن الكريم والمحفوظات"
        className="w-full max-w-2xl max-h-[85vh] rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150"
      >
        {/* Modal Top Tabs */}
        <div className="px-5 pt-4 pb-2 border-b border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-850/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'all'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300/60'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>البحث في جميع الآيات (٦,٢٣٦)</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'saved'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300/60'
              }`}
            >
              <BookmarkIcon className="w-4 h-4 fill-current" />
              <span>الآيات المحفوظة ({bookmarks.length.toLocaleString('ar-EG')})</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-850/50">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-emerald-700 dark:text-emerald-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === 'all'
                  ? 'اكتب كلمة أو آية للبحث (مثال: الله نور، العسر يسرا)...'
                  : 'ابحث في الآيات المحفوظة أو اسم السورة أو الملاحظات...'
              }
              className="w-full pr-12 pl-10 py-3.5 text-sm sm:text-base rounded-2xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-xs transition"
              autoFocus
            />
            {query ? (
              <button
                onClick={() => setQuery('')}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            ) : null}
          </div>

          {/* Quick suggestions if no query and on 'all' tab */}
          {activeTab === 'all' && !query && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
              <span className="flex items-center gap-1 font-semibold text-stone-600 dark:text-stone-400 ml-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                اقتراحات بحث:
              </span>
              {sampleSearches.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="px-2.5 py-1 rounded-lg bg-stone-200/60 dark:bg-stone-800 hover:bg-emerald-100 dark:hover:bg-emerald-950/60 hover:text-emerald-800 dark:hover:text-emerald-300 transition text-stone-700 dark:text-stone-300 text-[11px]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Results count indicator */}
          {activeTab === 'all' && query.trim().length >= 2 && (
            <div className="mt-2 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
              {searchResults.length === 0
                ? 'لم يتم العثور على آيات تطابق هذا البحث'
                : `تم العثور على ${searchResults.length.toLocaleString('ar-EG')} آية مباركة`}
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-stone-100 dark:divide-stone-800/80">
          {activeTab === 'saved' ? (
            /* SAVED BOOKMARKS & LAST READ TAB */
            <div className="space-y-4">
              {/* Last read position card if available */}
              {lastRead && (
                <div className="rounded-2xl p-4 bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 shadow-xs mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      <Clock className="w-3.5 h-3.5" />
                      آخر موضع تلاوة محفوظ
                    </span>
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                      صفحة {lastRead.pageNumber ? lastRead.pageNumber.toLocaleString('ar-EG') : '١'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                        سورة رقم {lastRead.surahNumber} · الآية {lastRead.ayahNumber.toLocaleString('ar-EG')}
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                        انقر للمتابعة الفورية من حيث توقفت
                      </p>
                    </div>
                    <button
                      onClick={() => handleSelect(lastRead.surahNumber, lastRead.ayahNumber)}
                      className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs transition shrink-0"
                    >
                      <span>متابعة القراءة</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {filteredBookmarks.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center mx-auto mb-3">
                    <BookmarkIcon className="w-6 h-6 fill-amber-500/30 text-amber-500" />
                  </div>
                  <p className="text-sm font-bold text-stone-800 dark:text-stone-200">
                    {query ? 'لا توجد إشارات محفوظة تطابق بحثك' : 'لا توجد إشارات مرجعية محفوظة بعد'}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm mx-auto">
                    يمكنك حفظ أي آية بالضغط على رقم الآية أو زر الإشارة المرجعية أثناء القراءة.
                  </p>
                </div>
              ) : (
                filteredBookmarks.map((bm) => (
                  <div
                    key={bm.id}
                    onClick={() => handleSelect(bm.surahNumber, bm.ayahNumber)}
                    className="p-4 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-amber-400 dark:hover:border-amber-600 bg-stone-50/60 dark:bg-stone-850/40 hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition cursor-pointer group shadow-2xs flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                        <span className="font-bold text-sm text-stone-900 dark:text-stone-100 group-hover:underline">
                          سورة {bm.surahName}
                        </span>
                        <span className="text-amber-600 dark:text-amber-400 font-bold">
                          · الآية {bm.ayahNumber.toLocaleString('ar-EG')}
                        </span>
                        <span className="text-stone-500 dark:text-stone-400">
                          (صفحة {bm.pageNumber ? bm.pageNumber.toLocaleString('ar-EG') : '١'})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(bm.surahNumber, bm.ayahNumber, true);
                          }}
                          className="px-2.5 py-1 text-xs rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold hover:bg-emerald-100 transition flex items-center gap-1"
                          title="عرض تفسير هذه الآية"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>التفسير</span>
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(bm.surahNumber, bm.ayahNumber);
                          }}
                          className="flex items-center gap-1 px-3 py-1 text-xs font-bold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs transition"
                        >
                          <span>انتقال</span>
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="font-quran text-base sm:text-lg text-stone-900 dark:text-stone-100 leading-relaxed text-right">
                      {bm.ayahText}
                    </p>

                    {bm.note && (
                      <p className="text-xs text-stone-500 dark:text-stone-400 italic">
                        ملاحظة: {bm.note}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : (
            /* ALL VERSES SEARCH TAB */
            <div>
              {!query ? (
                <div className="text-center py-12 px-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-base text-stone-800 dark:text-stone-200">
                    البحث الشامل في آيات القرآن الكريم
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm mx-auto">
                    ابحث عن أي كلمة أو عبارة من القرآن الكريم، وسيعرض لك نتائج مطابقة فورية مع إمكانية الانتقال المباشر للآية في أي سورة.
                  </p>
                </div>
              ) : query.trim().length < 2 ? (
                <div className="text-center py-10 text-xs text-stone-500">
                  يرجى كتابة حرفين على الأقل لبدء البحث...
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">
                    لا توجد نتائج مطابقة لـ "{query}"
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                    تأكد من كتابة الكلمات بشكل صحيح أو جرّب جزءاً من الآية.
                  </p>
                </div>
              ) : (
                searchResults.map((res) => (
                  <div
                    key={`${res.surahNumber}_${res.ayahNumber}`}
                    onClick={() => handleSelect(res.surahNumber, res.ayahNumber)}
                    className="w-full text-right py-3.5 px-3 rounded-2xl hover:bg-stone-50 dark:hover:bg-stone-850/60 transition group flex flex-col gap-1.5 cursor-pointer border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800"
                  >
                    <div className="flex items-center justify-between w-full text-xs">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-emerald-800 dark:text-emerald-400 text-sm group-hover:underline">
                          سورة {res.surahName}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          الآية {res.ayahNumber.toLocaleString('ar-EG')}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="text-stone-500 dark:text-stone-400">
                          صفحة {res.page.toLocaleString('ar-EG')} · الجزء {res.juz.toLocaleString('ar-EG')}
                        </span>

                        {res.isBookmarked && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 font-bold text-[10px] border border-amber-300 dark:border-amber-700">
                            <BookmarkIcon className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                            <span>إشارة محفوظة</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(res.surahNumber, res.ayahNumber, true);
                          }}
                          className="px-2 py-1 text-[11px] font-bold rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition"
                          title="الانتقال وعرض التفسير"
                        >
                          التفسير
                        </button>
                        <ChevronLeft className="w-4 h-4 text-stone-400 group-hover:text-emerald-600 transition group-hover:-translate-x-0.5" />
                      </div>
                    </div>

                    <p className="font-quran text-base sm:text-lg text-stone-900 dark:text-stone-100 leading-relaxed text-right">
                      {highlightMatch(res.ayahText, query)}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 flex items-center justify-between text-xs text-stone-500">
          <span>بحث محلي فوري يعمل 100% بدون إنترنت</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 font-semibold transition"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
