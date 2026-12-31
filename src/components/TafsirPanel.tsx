import React, { useState } from 'react';
import { Ayah, Surah } from '../types/quran';
import rawTafsirData from '../data/tafsir.json';
import { BookOpen, X, ChevronRight, ChevronLeft, Bookmark as BookmarkIcon, Copy, Check, Minimize2, Maximize2 } from 'lucide-react';

const tafsirMap = rawTafsirData as Record<string, string[]>;

interface TafsirPanelProps {
  isOpen: boolean;
  onClose: () => void;
  surah: Surah;
  activeAyah: Ayah | null;
  onSelectAyah: (ayahNumber: number) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const TafsirPanel: React.FC<TafsirPanelProps> = ({
  isOpen,
  onClose,
  surah,
  activeAyah,
  onSelectAyah,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [copied, setCopied] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isOpen) return null;

  // Fallback to ayah 1 if none active
  const currentAyah = activeAyah || surah.ayahs[0];
  const surahTafsir = tafsirMap[surah.number.toString()] || [];
  const tafsirText = surahTafsir[currentAyah.numberInSurah - 1] || 'التفسير غير متوفر حالياً لهذه الآية.';

  const handleCopy = async () => {
    const textToCopy = `﴿${currentAyah.text}﴾\n[سورة ${surah.name}: الآية ${currentAyah.numberInSurah}]\n\nالتفسير الميسر:\n${tafsirText}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  // Highlight words in parentheses like (الرَّحْمَنِ)
  const formatTafsir = (text: string) => {
    const parts = text.split(/(\([^)]+\))/g);
    return parts.map((part, index) => {
      if (part.startsWith('(') && part.endsWith(')')) {
        return (
          <span
            key={index}
            className="font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/60 px-1 py-0.5 rounded mx-0.5"
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="sticky bottom-0 z-40 w-full mt-6 rounded-t-3xl border-t-2 border-x-2 border-emerald-600/40 dark:border-emerald-500/30 bg-white/95 dark:bg-stone-900/95 shadow-2xl backdrop-blur-md transition-all duration-300">
      {/* Panel Header */}
      <div className="px-5 py-3 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3 bg-emerald-50/50 dark:bg-emerald-950/30 rounded-t-3xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
                خانة التفسير ومعاني الكلمات
              </h3>
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                (سورة {surah.name} · الآية {currentAyah.numberInSurah.toLocaleString('ar-EG')})
              </span>
            </div>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 block">
              الصفحة {currentAyah.page.toLocaleString('ar-EG')} · مجمع الملك فهد لطباعة المصحف الشريف
            </span>
          </div>
        </div>

        {/* Header Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title={isMinimized ? 'تكبير خانة التفسير' : 'تصغير'}
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title="إغلاق خانة التفسير"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Panel Body (Collapsible) */}
      {!isMinimized && (
        <div className="p-4 sm:p-6 space-y-4 max-h-[38vh] overflow-y-auto">
          {/* Active Verse Display */}
          <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-850/60 border border-stone-200 dark:border-stone-800 text-center">
            <p className="font-quran text-lg sm:text-xl text-stone-900 dark:text-stone-100 leading-loose">
              ﴿{currentAyah.text}﴾
            </p>
          </div>

          {/* Tafsir & Word Meanings Content */}
          <div className="p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 text-stone-800 dark:text-stone-200 text-sm sm:text-base leading-relaxed font-arabic">
            <span className="font-bold text-emerald-800 dark:text-emerald-400 block mb-1 text-xs">
              التفسير الميسر ومعاني المفردات:
            </span>
            {formatTafsir(tafsirText)}
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center justify-between pt-1 text-xs">
            {/* Previous Ayah */}
            <button
              onClick={() => onSelectAyah(currentAyah.numberInSurah - 1)}
              disabled={currentAyah.numberInSurah <= 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-30 transition font-semibold"
            >
              <ChevronRight className="w-3.5 h-3.5" />
              <span>الآية السابقة</span>
            </button>

            {/* Actions: Bookmark & Copy */}
            <div className="flex items-center gap-2">
              <button
                onClick={onToggleBookmark}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border font-semibold transition ${
                  isBookmarked
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                    : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <BookmarkIcon className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span>{isBookmarked ? 'محفوظة' : 'إشارة'}</span>
              </button>

              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 font-semibold transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'تم النسخ!' : 'نسخ التفسير'}</span>
              </button>
            </div>

            {/* Next Ayah */}
            <button
              onClick={() => onSelectAyah(currentAyah.numberInSurah + 1)}
              disabled={currentAyah.numberInSurah >= surah.numberOfAyahs}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-30 transition font-semibold"
            >
              <span>الآية التالية</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
