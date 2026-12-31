import React from 'react';
import { Bookmark, ReadingProgress } from '../types/quran';
import { Bookmark as BookmarkIcon, Clock, Trash2, ArrowLeft, BookOpen, X, BookmarkCheck, Plus } from 'lucide-react';

interface BookmarksModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarks: Bookmark[];
  onRemoveBookmark: (id: string) => void;
  onSelectBookmark: (surahNumber: number, ayahNumber: number) => void;
  lastRead: ReadingProgress | null;
  surahNamesMap: Record<number, string>;
  onBookmarkCurrentPosition?: () => void;
  currentSurahName?: string;
  currentAyahNumber?: number;
  currentPageNumber?: number;
  isCurrentPositionBookmarked?: boolean;
}

export const BookmarksModal: React.FC<BookmarksModalProps> = ({
  isOpen,
  onClose,
  bookmarks,
  onRemoveBookmark,
  onSelectBookmark,
  lastRead,
  surahNamesMap,
  onBookmarkCurrentPosition,
  currentSurahName,
  currentAyahNumber,
  currentPageNumber,
  isCurrentPositionBookmarked,
}) => {
  if (!isOpen) return null;

  const handleSelect = (surahNumber: number, ayahNumber: number) => {
    onSelectBookmark(surahNumber, ayahNumber);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs">
      <div 
        role="dialog"
        aria-label="قائمة الإشارات المرجعية ومواضع التلاوة"
        className="w-full max-w-lg max-h-[85vh] flex flex-col rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-850/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-2xs">
              <BookmarkCheck className="w-5 h-5 fill-amber-500 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                الإشارات المرجعية ومواضع التلاوة
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                العلامات المحفوظة للرجوع السريع إلى الآيات
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Quick Bookmark Current Position Button */}
          {onBookmarkCurrentPosition && (
            <div className="flex items-center justify-between p-3 rounded-2xl border border-amber-300 dark:border-amber-800/80 bg-amber-50/80 dark:bg-amber-950/40">
              <div className="text-xs">
                <span className="font-bold text-amber-900 dark:text-amber-300 block">
                  الموضع الحالي في التلاوة:
                </span>
                <span className="text-amber-800 dark:text-amber-400">
                  {currentSurahName || 'السورة الحالية'} · الآية {currentAyahNumber?.toLocaleString('ar-EG') || '١'} (صفحة {currentPageNumber?.toLocaleString('ar-EG') || '١'})
                </span>
              </div>
              <button
                onClick={onBookmarkCurrentPosition}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
                  isCurrentPositionBookmarked
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-amber-500 hover:bg-amber-600 text-white'
                }`}
              >
                <BookmarkIcon className={`w-3.5 h-3.5 ${isCurrentPositionBookmarked ? 'fill-white' : ''}`} />
                <span>{isCurrentPositionBookmarked ? 'إزالة الإشارة' : 'حفظ كإشارة مرجعية'}</span>
              </button>
            </div>
          )}

          {/* Last read position card */}
          {lastRead && (
            <div className="rounded-2xl p-4 bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <Clock className="w-3.5 h-3.5" />
                  آخر موضع تلاوة محفوظ
                </span>
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                  الصفحة {lastRead.pageNumber ? lastRead.pageNumber.toLocaleString('ar-EG') : '١'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                    {surahNamesMap[lastRead.surahNumber] || `سورة رقم ${lastRead.surahNumber}`}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                    الآية رقم {lastRead.ayahNumber.toLocaleString('ar-EG')} · الصفحة {lastRead.pageNumber ? lastRead.pageNumber.toLocaleString('ar-EG') : '١'}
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

          {/* Bookmarks Section */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                <BookmarkIcon className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>الإشارات المرجعية المحفوظة ({bookmarks.length.toLocaleString('ar-EG')})</span>
              </h3>
            </div>

            {bookmarks.length === 0 ? (
              <div className="text-center py-10 px-4 rounded-2xl border border-dashed border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-850/30">
                <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center mx-auto mb-3">
                  <BookmarkIcon className="w-6 h-6 fill-amber-500/30 text-amber-500" />
                </div>
                <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                  لم تقم بحفظ أي إشارة مرجعية بعد
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 max-w-xs mx-auto leading-relaxed">
                  أثناء القراءة، اضغط على رقم الآية أو زر الإشارة المرجعية لتثبيتها والرجوع إليها مباشرة في أي وقت.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookmarks.map((bm) => (
                  <div
                    key={bm.id}
                    onClick={() => handleSelect(bm.surahNumber, bm.ayahNumber)}
                    className="p-3.5 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-amber-400 dark:hover:border-amber-600 bg-stone-50/60 dark:bg-stone-800/40 hover:bg-amber-50/30 dark:hover:bg-amber-950/20 transition cursor-pointer group shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                          <span className="font-bold text-sm text-stone-900 dark:text-stone-100">
                            {bm.surahName}
                          </span>
                          <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                            · الآية {bm.ayahNumber.toLocaleString('ar-EG')}
                          </span>
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            (صفحة {bm.pageNumber ? bm.pageNumber.toLocaleString('ar-EG') : '١'})
                          </span>
                        </div>
                        <p className="font-quran text-base text-stone-700 dark:text-stone-300 mt-1.5 line-clamp-2 leading-relaxed">
                          {bm.ayahText}
                        </p>
                        {bm.note && (
                          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 italic">
                            ملاحظة: {bm.note}
                          </p>
                        )}
                        <span className="text-[10px] text-stone-400 block mt-1">
                          {new Date(bm.timestamp).toLocaleDateString('ar-EG', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-1.5 shrink-0 pt-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(bm.surahNumber, bm.ayahNumber);
                          }}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition"
                          title="الانتقال الفوري للآية"
                        >
                          <span>انتقال</span>
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveBookmark(bm.id);
                          }}
                          title="حذف الإشارة المرجعية"
                          className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
