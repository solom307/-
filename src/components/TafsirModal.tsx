import React, { useState } from 'react';
import { Ayah, Surah } from '../types/quran';
import rawTafsirData from '../data/tafsir.json';
import { BookOpen, X, ChevronRight, ChevronLeft, Bookmark as BookmarkIcon, Copy, Check, Type } from 'lucide-react';

const tafsirMap = rawTafsirData as Record<string, string[]>;

interface TafsirModalProps {
  isOpen: boolean;
  onClose: () => void;
  surah: Surah | null;
  ayah: Ayah | null;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onNavigateAyah: (nextAyahNumber: number) => void;
}

export const TafsirModal: React.FC<TafsirModalProps> = ({
  isOpen,
  onClose,
  surah,
  ayah,
  isBookmarked,
  onToggleBookmark,
  onNavigateAyah,
}) => {
  const [copied, setCopied] = useState(false);
  const [tafsirFontSize, setTafsirFontSize] = useState<number>(18);

  if (!isOpen || !surah || !ayah) return null;

  // Tafsir is 0-indexed in the array for ayah 1
  const surahTafsir = tafsirMap[surah.number.toString()] || [];
  const ayahTafsirText = surahTafsir[ayah.numberInSurah - 1] || 'التفسير غير متوفر حالياً لهذه الآية.';

  const handleCopy = async () => {
    const textToCopy = `﴿${ayah.text}﴾\n[سورة ${surah.name}: الآية ${ayah.numberInSurah}]\n\nالتفسير الميسر:\n${ayahTafsirText}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  // Format tafsir text: highlight words in parentheses like (الرَّحْمَنِ) as vocabulary words
  const formatTafsir = (text: string) => {
    // Regex to match (كلمة)
    const parts = text.split(/(\([^)]+\))/g);
    return parts.map((part, index) => {
      if (part.startsWith('(') && part.endsWith(')')) {
        return (
          <span
            key={index}
            className="font-bold text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-1 py-0.5 rounded-md mx-0.5"
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl max-h-[88vh] rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                التفسير ومعاني الكلمات
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                سورة {surah.name} · الآية {ayah.numberInSurah.toLocaleString('ar-EG')} (الجزء {ayah.juz.toLocaleString('ar-EG')})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Font size toggle for tafsir */}
            <button
              onClick={() => setTafsirFontSize((s) => (s >= 22 ? 16 : s + 2))}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
              title="تغيير حجم خط التفسير"
            >
              <Type className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Ayah Card */}
          <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-850/60 border border-stone-200 dark:border-stone-800 text-center shadow-xs">
            <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 block mb-2">
              الآية الكريمة
            </span>
            <p className="font-quran text-xl sm:text-2xl text-stone-900 dark:text-stone-100 leading-loose">
              ﴿{ayah.text}﴾
            </p>
          </div>

          {/* Tafsir Card */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                التفسير الميسر ومعاني المفردات
              </span>
              <span className="text-[11px] text-stone-400">
                مجمع الملك فهد لطباعة المصحف الشريف
              </span>
            </div>

            <div
              className="p-5 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 text-stone-800 dark:text-stone-200 leading-relaxed font-arabic"
              style={{ fontSize: `${tafsirFontSize}px` }}
            >
              {formatTafsir(ayahTafsirText)}
            </div>
          </div>
        </div>

        {/* Footer with Navigation & Actions */}
        <div className="p-4 border-t border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/80 flex items-center justify-between gap-2">
          {/* Previous Ayah Tafsir */}
          <button
            onClick={() => onNavigateAyah(ayah.numberInSurah - 1)}
            disabled={ayah.numberInSurah <= 1}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 disabled:opacity-30 transition"
          >
            <ChevronRight className="w-4 h-4" />
            <span>الآية السابقة</span>
          </button>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleBookmark}
              className={`p-2 rounded-xl border text-xs font-semibold transition ${
                isBookmarked
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
                  : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
              title={isBookmarked ? 'إزالة الإشارة المرجعية' : 'حفظ كإشارة مرجعية'}
            >
              <BookmarkIcon className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-stone-500" />}
              <span>{copied ? 'تم النسخ!' : 'نسخ التفسير'}</span>
            </button>
          </div>

          {/* Next Ayah Tafsir */}
          <button
            onClick={() => onNavigateAyah(ayah.numberInSurah + 1)}
            disabled={ayah.numberInSurah >= surah.numberOfAyahs}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 disabled:opacity-30 transition"
          >
            <span>الآية التالية</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
