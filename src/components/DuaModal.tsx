import React, { useState } from 'react';
import { DUA_KHATM_QURAN_SECTIONS } from '../data/duaData';
import { X, HeartHandshake, Copy, Check, Type } from 'lucide-react';

interface DuaModalProps {
  isOpen: boolean;
  onClose: () => void;
  fontSize: number;
}

export const DuaModal: React.FC<DuaModalProps> = ({ isOpen, onClose, fontSize }) => {
  const [copied, setCopied] = useState(false);
  const [duaFontSize, setDuaFontSize] = useState<number>(Math.max(20, fontSize - 2));

  if (!isOpen) return null;

  const handleCopyAll = async () => {
    const fullText = DUA_KHATM_QURAN_SECTIONS.map(
      (sec) => `【${sec.title}】\n` + sec.prayers.join('\n\n')
    ).join('\n\n');

    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-3xl max-h-[88vh] rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                دعاء ختم القرآن الكريم المبارك
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                دعاء جامع مبارك مأثور يُستحب التوجه به عند إتمام تلاوة كتاب الله
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDuaFontSize((s) => (s >= 28 ? 18 : s + 2))}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
              title="تكبير/تصغير خط الدعاء"
            >
              <Type className="w-4 h-4" />
            </button>
            <button
              onClick={handleCopyAll}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
              title="نسخ نص الدعاء كاملاً"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Prayers Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8">
          {/* Basmalah Opening */}
          <div className="text-center pb-4 border-b border-stone-100 dark:border-stone-800">
            <p className="font-quran text-2xl md:text-3xl text-emerald-800 dark:text-emerald-400 font-bold leading-relaxed">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
          </div>

          {/* Structured Sections */}
          {DUA_KHATM_QURAN_SECTIONS.map((section, sIndex) => (
            <div key={sIndex} className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <h3 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">
                  {section.title}
                </h3>
                <div className="flex-1 h-px bg-stone-100 dark:bg-stone-800" />
              </div>

              <div className="space-y-3.5 bg-stone-50/50 dark:bg-stone-850/40 p-4 sm:p-5 rounded-2xl border border-stone-200/60 dark:border-stone-800/60">
                {section.prayers.map((prayer, pIndex) => (
                  <p
                    key={pIndex}
                    className="font-quran text-stone-800 dark:text-stone-200 leading-loose text-justify"
                    style={{ fontSize: `${duaFontSize}px` }}
                  >
                    {prayer}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-6 border-t border-stone-200 dark:border-stone-800 text-center">
            <span className="text-xs text-stone-500 dark:text-stone-400 font-arabic">
              تقبل الله منا ومنكم صالح الأعمال وتلاوة القرآن العظيم وجعله لنا شفيعاً ونوراً
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-900/80 flex items-center justify-between">
          <span className="text-xs text-stone-500">
            {copied ? 'تم نسخ الدعاء إلى الحافظة' : 'دعاء ختم القرآن الكريم'}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs transition"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
