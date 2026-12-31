import React from 'react';
import { ThemeMode, ViewMode } from '../types/quran';
import { X, Sun, Moon, Eye, Smartphone, Type, BookOpen } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  showInlineTafsir: boolean;
  setShowInlineTafsir: (show: boolean) => void;
  wakeLockActive: boolean;
  toggleWakeLock: () => void;
  wakeLockSupported: boolean;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  fontSize,
  setFontSize,
  theme,
  setTheme,
  viewMode,
  setViewMode,
  showInlineTafsir,
  setShowInlineTafsir,
  wakeLockActive,
  toggleWakeLock,
  wakeLockSupported,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              إعدادات القراءة والمظهر والتفسير
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Theme Selector */}
          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 mb-2.5">
              وضع القراءة (المظهر)
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setTheme('light')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition ${
                  theme === 'light'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs'
                    : 'border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/40 text-stone-700 dark:text-stone-300'
                }`}
              >
                <Sun className="w-5 h-5 mb-1.5 text-amber-500" />
                <span>النهاري</span>
              </button>

              <button
                onClick={() => setTheme('dark')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition ${
                  theme === 'dark'
                    ? 'border-emerald-500 bg-stone-800 text-emerald-400 shadow-xs'
                    : 'border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/40 text-stone-700 dark:text-stone-300'
                }`}
              >
                <Moon className="w-5 h-5 mb-1.5 text-indigo-400" />
                <span>المظلم (ليلي)</span>
              </button>

              <button
                onClick={() => setTheme('sepia')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition ${
                  theme === 'sepia'
                    ? 'border-amber-600 bg-[#f4ebda] text-[#4a3b2c] shadow-xs'
                    : 'border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/40 text-stone-700 dark:text-stone-300'
                }`}
              >
                <Eye className="w-5 h-5 mb-1.5 text-amber-700" />
                <span>مصحف ورقي</span>
              </button>
            </div>
          </div>

          {/* Font Size Adjuster */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                <Type className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                حجم خط الآيات
              </label>
              <span className="text-xs font-bold font-mono text-emerald-700 dark:text-emerald-400">
                {fontSize} بكسل
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setFontSize(Math.max(20, fontSize - 2))}
                className="w-10 h-10 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-center font-bold text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
                title="تصغير الخط"
              >
                A-
              </button>
              <input
                type="range"
                min="20"
                max="46"
                step="2"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="flex-1 accent-emerald-600 cursor-pointer h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none"
              />
              <button
                onClick={() => setFontSize(Math.min(46, fontSize + 2))}
                className="w-10 h-10 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-center font-bold text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
                title="تكبير الخط"
              >
                A+
              </button>
            </div>

            {/* Live font preview */}
            <div className="mt-3 p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/40 text-center">
              <span className="text-[11px] text-stone-400 block mb-1">معاينة الخط:</span>
              <p
                className="font-quran text-stone-900 dark:text-stone-100 leading-relaxed"
                style={{ fontSize: `${fontSize}px` }}
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
            </div>
          </div>

          {/* View Mode */}
          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-stone-400 mb-2">
              طريقة عرض النص
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setViewMode('mushaf')}
                className={`p-3 rounded-xl border text-xs font-semibold text-center transition ${
                  viewMode === 'mushaf'
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 shadow-xs'
                    : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
                }`}
              >
                نص المصحف المتصل
              </button>
              <button
                onClick={() => setViewMode('verses')}
                className={`p-3 rounded-xl border text-xs font-semibold text-center transition ${
                  viewMode === 'verses'
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 shadow-xs'
                    : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800'
                }`}
              >
                آية تلو آية
              </button>
            </div>
          </div>

          {/* Inline Tafsir Toggle */}
          <div className="pt-2 border-t border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                    إظهار التفسير الميسر دائماً
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    عرض تفسير ومعاني كل آية مباشرة أثناء التلاوة
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowInlineTafsir(!showInlineTafsir)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  showInlineTafsir ? 'bg-emerald-600' : 'bg-stone-300 dark:bg-stone-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    showInlineTafsir ? '-translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Keep Screen Awake (شاشة لا تنقطع) */}
          <div className="pt-2 border-t border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    wakeLockActive
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-400'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                    شاشة لا تنقطع (إبقاء الشاشة مضاءة)
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    تمنع قفل أو انطفاء الشاشة أثناء تلاوة القرآن
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleWakeLock}
                disabled={!wakeLockSupported}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  wakeLockActive ? 'bg-emerald-600' : 'bg-stone-300 dark:bg-stone-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    wakeLockActive ? '-translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            {!wakeLockSupported && (
              <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-2">
                ميزة إبقاء الشاشة غير مدعومة على هذا المتصفح القديم، ولكن التطبيق يعمل بكفاءة.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-stone-50 dark:bg-stone-800/40 border-t border-stone-200 dark:border-stone-800 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm transition"
          >
            حفظ وإغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
