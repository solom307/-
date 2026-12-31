import React from 'react';
import { ThemeMode } from '../types/quran';
import { PWAInstallButton } from './PWAInstallButton';
import { 
  BookMarked, 
  Menu, 
  Settings2, 
  Sun, 
  Moon, 
  Eye, 
  Smartphone,
  BookOpen,
  Search,
  HeartHandshake,
  BookmarkCheck
} from 'lucide-react';

interface HeaderProps {
  currentSurahName: string;
  currentSurahNumber: number;
  currentJuz: number;
  theme: ThemeMode;
  onThemeCycle: () => void;
  wakeLockActive: boolean;
  onToggleWakeLock: () => void;
  wakeLockSupported: boolean;
  onOpenSurahDrawer: () => void;
  onOpenBookmarks: () => void;
  bookmarksCount: number;
  onOpenSettings: () => void;
  onOpenDua: () => void;
  onOpenSearch: () => void;
  onToggleTafsirBox?: () => void;
  isTafsirBoxOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onThemeCycle,
  wakeLockActive,
  onToggleWakeLock,
  wakeLockSupported,
  onOpenSurahDrawer,
  onOpenBookmarks,
  bookmarksCount,
  onOpenSettings,
  onOpenDua,
  onOpenSearch,
  onToggleTafsirBox,
  isTafsirBoxOpen,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-stone-200/80 dark:border-stone-800/80 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-6">
        {/* Zone 1: Brand title, single line */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenSurahDrawer}
            className="md:hidden p-2 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
            title="فهرس السور والصفحات"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onOpenSurahDrawer();
            }}
            className="text-lg md:text-xl font-bold tracking-tight text-emerald-800 dark:text-emerald-400 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-serif text-sm shadow-xs">
              ن
            </div>
            <span>مصحف النور</span>
          </a>
        </div>

        {/* Zone 2: Navigation Links & Controls */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-stone-600 dark:text-stone-300">
          {/* Tafsir Box Toggle */}
          {onToggleTafsirBox && (
            <button
              onClick={onToggleTafsirBox}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition whitespace-nowrap shrink-0 text-xs font-bold border ${
                isTafsirBoxOpen
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                  : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
              }`}
              title="فتح أو إغلاق خانة التفسير ومعاني الكلمات"
            >
              <BookOpen className="w-4 h-4" />
              <span>خانة التفسير</span>
            </button>
          )}

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-800 dark:hover:text-emerald-300 transition whitespace-nowrap shrink-0 text-xs font-semibold"
          >
            <Search className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>البحث في الآيات</span>
          </button>

          <button
            onClick={onOpenSurahDrawer}
            className="flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400 transition whitespace-nowrap shrink-0"
          >
            <span>فهرس السور والصفحات</span>
          </button>

          <button
            onClick={onOpenBookmarks}
            className="flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400 transition whitespace-nowrap shrink-0"
          >
            <BookMarked className="w-4 h-4" />
            <span>الإشارات</span>
            {bookmarksCount > 0 && (
              <span className="text-xs bg-amber-500 text-white px-1.5 py-0.2 rounded-full font-bold">
                {bookmarksCount.toLocaleString('ar-EG')}
              </span>
            )}
          </button>

          <button
            onClick={onToggleWakeLock}
            disabled={!wakeLockSupported}
            title={
              wakeLockActive
                ? 'شاشة لا تنقطع: مفعلة'
                : 'شاشة لا تنقطع: متوقفة'
            }
            className={`flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
              wakeLockActive
                ? 'text-amber-600 dark:text-amber-400 font-bold'
                : 'hover:text-emerald-700 dark:hover:text-emerald-400'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>شاشة لا تنقطع</span>
            {wakeLockActive && (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            )}
          </button>

          <button
            onClick={onOpenDua}
            className="flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400 transition whitespace-nowrap shrink-0 font-medium"
          >
            <HeartHandshake className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>دعاء الختم</span>
          </button>
        </nav>

        {/* Zone 3: Primary Action & Quick Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">

          {/* Quick Bookmarks Button for Mobile & Tablets */}
          <button
            onClick={onOpenBookmarks}
            className="lg:hidden relative p-2 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title="الإشارات المرجعية المحفوظة"
          >
            <BookMarked className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            {bookmarksCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-amber-500 text-white min-w-4 h-4 px-1 rounded-full font-bold flex items-center justify-center shadow-xs">
                {bookmarksCount.toLocaleString('ar-EG')}
              </span>
            )}
          </button>

          {/* Quick Tafsir Toggle */}
          {onToggleTafsirBox && (
            <button
              onClick={onToggleTafsirBox}
              className={`p-2 rounded-xl transition ${
                isTafsirBoxOpen
                  ? 'bg-emerald-700 text-white'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
              title={isTafsirBoxOpen ? 'إغلاق خانة التفسير' : 'فتح خانة التفسير'}
            >
              <BookOpen className="w-5 h-5" />
            </button>
          )}

          {/* Search button */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
            title="بحث في الآيات"
          >
            <Search className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          </button>

          {/* Theme Quick Cycle (Light -> Dark -> Sepia) */}
          <button
            onClick={onThemeCycle}
            className="p-2 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title="تغيير المظهر (نهاري / ليلي / ورقي)"
          >
            {theme === 'light' ? (
              <Sun className="w-5 h-5 text-amber-500" />
            ) : theme === 'dark' ? (
              <Moon className="w-5 h-5 text-indigo-400" />
            ) : (
              <Eye className="w-5 h-5 text-amber-700" />
            )}
          </button>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            title="إعدادات الخط والمظهر"
          >
            <Settings2 className="w-5 h-5" />
          </button>

          {/* Install PWA Button */}
          <PWAInstallButton />
        </div>
      </div>
    </header>
  );
};
