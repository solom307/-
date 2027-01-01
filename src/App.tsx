import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Info,
  Moon,
  PlusSquare,
  Search,
  Share,
  Smartphone,
  Sun,
  Type,
  X,
} from 'lucide-react';
import rawQuranData from './data/quran.json';
import rawTafsirData from './data/tafsir.json';
import rawGharibData from './data/gharib.json';
import { usePWAInstall } from './hooks/usePWAInstall';

const HandsPrayingIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M11 19v-7.5a1.5 1.5 0 0 0-3 0V15l-1.5-2.5a1.3 1.3 0 0 0-2.2 1.3L7 19c.6 1.2 1.7 2 3 2h1v-2Z" />
    <path d="M13 19v-7.5a1.5 1.5 0 0 1 3 0V15l1.5-2.5a1.3 1.3 0 0 1 2.2 1.3L17 19c-.6 1.2-1.7 2-3 2h-1v-2Z" />
    <path d="M8.5 8.5V4.8a1.3 1.3 0 0 1 2.6 0V10" />
    <path d="M15.5 8.5V4.8a1.3 1.3 0 0 0-2.6 0V10" />
  </svg>
);

const AppleIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

const AndroidIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.523 15.341a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5m-11.046 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.137 8.95a11.79 11.79 0 0 0-5.137-1.15c-1.852 0-3.598.414-5.137 1.15L4.841 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.659 0 18.761h24c-.343-4.102-2.688-7.575-6.118-9.44" />
  </svg>
);

const SURAH_NAMES = [
  "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس",
  "هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه",
  "الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم",
  "لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر",
  "فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق",
  "الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة",
  "الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج",
  "نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس",
  "التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد",
  "الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات",
  "القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر",
  "المسد","الإخلاص","الفلق","الناس"
];

interface Ayah {
  number: number;
  numberInSurah: number;
  text: string;
  juz?: number;
  hizbQuarter?: number;
}

interface Surah {
  number: number;
  name: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

const surahsList = rawQuranData as unknown as Surah[];
const tafsirDictionary = rawTafsirData as Record<string, string[]>;
const gharibDictionary = rawGharibData as Record<string, Record<string, string>>;

const formatQuranDisplayText = (text: string) =>
  text
    // Use small high maddah (U+06E4) so maddah positions cleanly above dagger alif in Amiri Quran
    .replace(/\u0653/g, '\u06E4')
    // Make 17:7 (لِيَسُۥٓـُٔوا۟) clear with full waw, high maddah, and standalone hamza matching سُوٓءُ
    .replace(/\u06E5\u06E4\u0640\u0654\u064F/g, '\u0648\u06E4\u0621\u064F')
    // Tanzil v1.1: replace mid-word non-joining small yeh (U+06E6) with connected tatweel + small high yeh (U+0640 U+06E7)
    // Skip U+06E6 followed by shadda/fatha (7:196, 27:36) to avoid colliding above-marks on the same tatweel
    .replace(/\u06E6(?=\u0650?[\u0621-\u064A])/g, '\u0640\u06E7')
    // Strip Tanzil sequential-tanween markers (U+06E2/U+06ED) that render as small meem in Amiri Quran
    // Keep them only for true iqlab when followed by ba (ب)
    .replace(/([\u064B\u064C\u064D])[\u06E2\u06ED](?![\u0627\u0649\u0670\u06E4\u0653\s\u06D6-\u06DE\u06DF-\u06E1\u06E3\u06E9-\u06EC]*\u0628)/g, '$1');

const BISMILLAH_VARIANTS = [
  'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  'بِسْمِ ٱللَّهِ ٱلرَّحْمَنِ ٱلرَّحِيمِ',
  'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
];

const stripLeadingBismillah = (surahNumber: number, ayahNumber: number, text: string) => {
  let clean = text.trim();
  if (surahNumber !== 1 && surahNumber !== 9 && ayahNumber === 1) {
    for (const variant of BISMILLAH_VARIANTS) {
      if (clean.startsWith(variant)) {
        clean = clean.slice(variant.length).trim();
        break;
      }
    }
    const normalizedPrefix = clean.replace(/[\u064B-\u065F\u0670]/g, '');
    if (normalizedPrefix.startsWith('بسم ٱلله') || normalizedPrefix.startsWith('بسم الله')) {
      const words = clean.split(/\s+/);
      if (words.length >= 4) clean = words.slice(4).join(' ').trim();
    }
  }
  return clean;
};

const normalizeArabicForSearch = (text: string) => {
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  return text
    .replace(/[٠-٩]/g, d => String(arabicDigits.indexOf(d)))
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
};

const renderGharibText = (text: string) => {
  const parts = text.split(/(﴿[^﴾]+﴾|"[^"]+")/g);
  return parts.map((part, idx) => {
    if ((part.startsWith('﴿') && part.endsWith('﴾')) || (part.startsWith('"') && part.endsWith('"'))) {
      return (
        <span key={idx} className="gharib-term">
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const toArabicNumeral = (num: number) => {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().split('').map(c => arabicNumbers[parseInt(c, 10)]).join('');
};

const QUARTER_NAMES = ['الربع الأول', 'الربع الثاني', 'الربع الثالث', 'الربع الرابع'];

const getQuranPosition = (ayah?: Pick<Ayah, 'juz' | 'hizbQuarter'> | null) => {
  if (!ayah) return null;
  const hq = ayah.hizbQuarter || 1;
  const juz = ayah.juz || Math.floor((hq - 1) / 8) + 1;
  const hizb = Math.floor((hq - 1) / 4) + 1;
  const quarter = ((hq - 1) % 4) + 1;
  return {
    juz,
    hizb,
    quarter,
    hizbQuarter: hq,
    quarterName: QUARTER_NAMES[quarter - 1]
  };
};

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'reader' | 'dua'>('home');
  const [currentSurahId, setCurrentSurahId] = useState<number | null>(null);
  const [activeAyahInView, setActiveAyahInView] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleAyahResults, setVisibleAyahResults] = useState<number>(50);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('quran_dark_mode') === 'enabled';
  });

  // Bookmark state
  const [bookmark, setBookmark] = useState<{ surah: number; ayah: number } | null>(() => {
    try {
      const saved = localStorage.getItem('quran_bookmark');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'info' | 'success' | 'error'; visible: boolean }>({
    message: '',
    type: 'info',
    visible: false
  });
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ message, type, visible: true });
    toastTimeoutRef.current = setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  // Tafsir Modal state
  const [isTafsirOpen, setIsTafsirOpen] = useState(false);
  const [tafsirSurahNum, setTafsirSurahNum] = useState<number>(1);
  const [tafsirAyahNum, setTafsirAyahNum] = useState<number>(1);
  const [tafsirFontSizeIdx, setTafsirFontSizeIdx] = useState<number>(0);
  const [copiedTafsir, setCopiedTafsir] = useState(false);
  const tafsirFontSizes = ['text-base sm:text-lg', 'text-lg sm:text-xl', 'text-xl sm:text-2xl'];

  // PWA Install state & handlers
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [copiedAppUrl, setCopiedAppUrl] = useState(false);

  const handleInstallClick = async () => {
    if (isInstalled) {
      showToast('التطبيق مثبت بالفعل على جهازك ويعمل بدون إنترنت', 'success');
      return;
    }
    if (isInstallable) {
      const outcome = await install();
      if (outcome) {
        showToast('تم بدء تثبيت التطبيق بنجاح!', 'success');
        return;
      }
    }
    // Show instruction guide modal (for iOS, iframe preview, or browsers without prompt event)
    setIsInstallModalOpen(true);
  };

  const handleCopyAppUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedAppUrl(true);
      showToast('تم نسخ الرابط بنجاح!', 'success');
      setTimeout(() => setCopiedAppUrl(false), 2500);
    } catch {
      showToast('تعذر نسخ الرابط', 'error');
    }
  };

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('quran_dark_mode', 'enabled');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('quran_dark_mode', 'disabled');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Wake lock
  useEffect(() => {
    let wakeLock: any = null;
    const requestLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLock = await (navigator as any).wakeLock.request('screen');
        }
      } catch {}
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        requestLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('click', requestLock, { once: true });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Current surah data
  const currentSurah = useMemo(() => {
    if (!currentSurahId) return null;
    return surahsList.find(s => s.number === currentSurahId) || null;
  }, [currentSurahId]);

  // Current active reading position (Juz / Hizb / Rub')
  const activePosition = useMemo(() => {
    if (!currentSurah) return null;
    const ayahObj =
      currentSurah.ayahs.find(a => a.numberInSurah === activeAyahInView) ||
      currentSurah.ayahs[0];
    return getQuranPosition(ayahObj);
  }, [currentSurah, activeAyahInView]);

  // Pre-indexed normalized surahs and ayahs for instant offline search
  const normalizedSurahs = useMemo(
    () =>
      SURAH_NAMES.map((name, idx) => ({
        number: idx + 1,
        name,
        normalized: normalizeArabicForSearch(name),
      })),
    []
  );

  const normalizedAyahIndex = useMemo(() => {
    const items: Array<{
      surahNumber: number;
      surahName: string;
      ayahNumber: number;
      text: string;
      normalized: string;
      juz?: number;
      hizbQuarter?: number;
    }> = [];
    for (const surah of surahsList) {
      const surahName = SURAH_NAMES[surah.number - 1] || surah.name;
      for (const ayah of surah.ayahs) {
        const cleanText = stripLeadingBismillah(surah.number, ayah.numberInSurah, ayah.text);
        items.push({
          surahNumber: surah.number,
          surahName,
          ayahNumber: ayah.numberInSurah,
          text: cleanText,
          normalized: normalizeArabicForSearch(cleanText),
          juz: ayah.juz,
          hizbQuarter: ayah.hizbQuarter,
        });
      }
    }
    return items;
  }, []);

  const searchResults = useMemo(() => {
    const raw = searchQuery.trim();
    if (!raw) return null;

    const normalized = normalizeArabicForSearch(raw);
    const cleanedRef = normalized.replace(/^(سوره|سورة)\s+/, '');

    // Direct reference match: "2:255" or "2 255" or "البقرة 255" or "البقرة:255"
    let directMatch: (typeof normalizedAyahIndex)[number] | null = null;
    const numRef = cleanedRef.match(/^(\d{1,3})\s*[:\-،,/\s]\s*(\d{1,3})$/);
    if (numRef) {
      const sNum = parseInt(numRef[1], 10);
      const aNum = parseInt(numRef[2], 10);
      directMatch =
        normalizedAyahIndex.find(item => item.surahNumber === sNum && item.ayahNumber === aNum) || null;
    } else {
      const nameRef = cleanedRef.match(/^(.+?)\s*[:\-،,/]?\s*(?:ايه\s*)?(\d{1,3})$/);
      if (nameRef) {
        const sQuery = nameRef[1].trim();
        const aNum = parseInt(nameRef[2], 10);
        const targetSurah = normalizedSurahs.find(s => s.normalized === sQuery || s.normalized.includes(sQuery));
        if (targetSurah) {
          directMatch =
            normalizedAyahIndex.find(
              item => item.surahNumber === targetSurah.number && item.ayahNumber === aNum
            ) || null;
        }
      }
    }

    const matchingSurahs = normalizedSurahs.filter(
      s => s.normalized.includes(cleanedRef) || String(s.number) === cleanedRef
    );

    const matchingAyahs =
      normalized.length >= 2 || directMatch
        ? (() => {
            const matches = normalizedAyahIndex.filter(item =>
              normalized.length >= 2 ? item.normalized.includes(normalized) : false
            );
            if (directMatch && !matches.some(m => m.surahNumber === directMatch!.surahNumber && m.ayahNumber === directMatch!.ayahNumber)) {
              return [directMatch, ...matches];
            }
            if (directMatch) {
              return [
                directMatch,
                ...matches.filter(m => !(m.surahNumber === directMatch!.surahNumber && m.ayahNumber === directMatch!.ayahNumber)),
              ];
            }
            return matches;
          })()
        : [];

    return {
      surahs: matchingSurahs,
      ayahs: matchingAyahs,
    };
  }, [searchQuery, normalizedSurahs, normalizedAyahIndex]);

  // Open surah
  const openSurah = (surahNumber: number, targetAyah: number | null = null) => {
    setCurrentSurahId(surahNumber);
    setActiveAyahInView(targetAyah || 1);
    setCurrentView('reader');

    if (targetAyah) {
      setTimeout(() => {
        const el = document.getElementById(`ayah-${targetAyah}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.style.backgroundColor = document.body.classList.contains('dark-mode')
            ? 'rgba(251, 191, 36, 0.25)'
            : '#fef3c7';
          setTimeout(() => {
            el.style.backgroundColor = 'transparent';
          }, 2200);
        }
      }, 300);
    } else {
      setTimeout(() => {
        const readerEl = document.getElementById('view-reader');
        if (readerEl) readerEl.scrollTop = 0;
      }, 0);
    }
  };

  // Track visible ayah in reader (IntersectionObserver + reliable scroll listener for nested scroll containers)
  useEffect(() => {
    if (currentView !== 'reader' || !currentSurah) return;

    const readerEl = document.getElementById('view-reader');
    if (!readerEl) return;

    const updateVisibleAyah = () => {
      const readerRect = readerEl.getBoundingClientRect();
      const targetY = readerRect.top + Math.min(120, readerRect.height * 0.2);
      const ayahs = readerEl.querySelectorAll('.ayah-wrapper');
      for (let i = 0; i < ayahs.length; i++) {
        const el = ayahs[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom >= targetY) {
          const ayahAttr = el.getAttribute('data-ayah');
          if (ayahAttr) {
            setActiveAyahInView(parseInt(ayahAttr, 10));
          }
          break;
        }
      }
    };

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateVisibleAyah);
    };

    readerEl.addEventListener('scroll', handleScroll, { passive: true });
    updateVisibleAyah();

    return () => {
      readerEl.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [currentView, currentSurah]);

  // Bookmark handler
  const saveCurrentBookmark = () => {
    if (!currentSurahId) return;
    const newBookmark = {
      surah: currentSurahId,
      ayah: activeAyahInView
    };
    localStorage.setItem('quran_bookmark', JSON.stringify(newBookmark));
    setBookmark(newBookmark);
    showToast(`تم حفظ الإشارة: سورة ${SURAH_NAMES[currentSurahId - 1]}، آية ${activeAyahInView}`, 'success');
  };

  const loadBookmark = () => {
    if (bookmark) {
      openSurah(bookmark.surah, bookmark.ayah);
    } else {
      showToast('لا توجد إشارة مرجعية محفوظة حالياً', 'error');
    }
  };

  const isCurrentSurahBookmarked = bookmark && currentSurahId === bookmark.surah;

  // Open Tafsir Modal
  const openTafsirModal = (surahNum: number, ayahNum: number) => {
    setTafsirSurahNum(surahNum);
    setTafsirAyahNum(ayahNum);
    setIsTafsirOpen(true);
    setCopiedTafsir(false);
  };

  const closeTafsirModal = () => {
    setIsTafsirOpen(false);
  };

  // Tafsir modal data calculation
  const tafsirSurahData = useMemo(() => {
    return surahsList.find(s => s.number === tafsirSurahNum) || null;
  }, [tafsirSurahNum]);

  const tafsirAyahObj = useMemo(() => {
    if (!tafsirSurahData) return null;
    return tafsirSurahData.ayahs.find(a => a.numberInSurah === tafsirAyahNum) || null;
  }, [tafsirSurahData, tafsirAyahNum]);

  const tafsirPosition = useMemo(() => getQuranPosition(tafsirAyahObj), [tafsirAyahObj]);

  const tafsirAyahCleanText = useMemo(() => {
    if (!tafsirAyahObj) return '';
    let text = tafsirAyahObj.text.trim();
    if (tafsirSurahNum !== 1 && tafsirSurahNum !== 9 && tafsirAyahNum === 1) {
      const bismillahVariants = [
        "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
        "بِسْمِ ٱللَّهِ ٱلرَّحْمَنِ ٱلرَّحِيمِ",
        "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ",
        "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
      ];
      for (const bism of bismillahVariants) {
        if (text.startsWith(bism)) {
          text = text.substring(bism.length).trim();
          break;
        }
      }
    }
    return text;
  }, [tafsirAyahObj, tafsirSurahNum, tafsirAyahNum]);

  const currentAyahTafsir = useMemo(() => {
    const list = tafsirDictionary[tafsirSurahNum.toString()];
    if (!list || !list[tafsirAyahNum - 1]) {
      return 'التفسير الميسر غير متوفر حالياً لهذه الآية.';
    }
    return list[tafsirAyahNum - 1];
  }, [tafsirSurahNum, tafsirAyahNum]);

  const currentAyahGharib = useMemo(() => {
    const surahMap = gharibDictionary[tafsirSurahNum.toString()];
    const entry = surahMap ? surahMap[tafsirAyahNum.toString()] : undefined;
    return entry && entry.trim() ? entry.trim() : '';
  }, [tafsirSurahNum, tafsirAyahNum]);

  // Extract word meanings from parenthetical markers like (الكلمة) معناها
  const extractedWords = useMemo(() => {
    const words: { word: string; meaning: string }[] = [];
    const regex = /\(([^)]+)\)\s*([^(\n.]+)/g;
    let match;
    while ((match = regex.exec(currentAyahTafsir)) !== null) {
      const word = match[1].trim();
      const meaning = match[2].trim();
      if (word && meaning && meaning.length > 1) {
        words.push({ word, meaning });
      }
    }
    return words;
  }, [currentAyahTafsir]);

  const navigateTafsir = (delta: number) => {
    if (!tafsirSurahData) return;
    const next = tafsirAyahNum + delta;
    if (next >= 1 && next <= tafsirSurahData.numberOfAyahs) {
      setTafsirAyahNum(next);
      setCopiedTafsir(false);
    }
  };

  const handleCopyTafsir = async () => {
    const gharibBlock = currentAyahGharib
      ? `\n\nمفردات الآية (التبيان في تفسير غريب القرآن - ابن الهائم):\n${currentAyahGharib}`
      : '';
    const textToCopy = `﴿${tafsirAyahCleanText}﴾\n[سورة ${SURAH_NAMES[tafsirSurahNum - 1]}: الآية ${tafsirAyahNum}]${gharibBlock}\n\nالتفسير الميسر:\n${currentAyahTafsir}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedTafsir(true);
      setTimeout(() => setCopiedTafsir(false), 2000);
    } catch {
      showToast('تعذر نسخ التفسير', 'error');
    }
  };

  // Header title calculation
  const getHeaderTitle = () => {
    if (currentView === 'reader' && currentSurahId) {
      return `سورة ${SURAH_NAMES[currentSurahId - 1]}`;
    }
    if (currentView === 'dua') {
      return "دعاء الختم";
    }
    return "القرآن الكريم";
  };

  return (
    <div className="flex flex-col h-screen h-[100dvh]">
      {/* Header */}
      <header className="bg-emerald-900 text-amber-50 px-3 py-3 sm:p-4 shadow-md flex flex-wrap justify-between items-center gap-2 z-20 relative shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {currentView === 'reader' && (
            <button
              id="btn-back"
              className="text-lg sm:text-xl p-1.5 sm:p-2 active:scale-95 transition-transform shrink-0"
              onClick={() => setCurrentView('home')}
              aria-label="العودة"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
          <h1 id="header-title" className="text-xl sm:text-2xl font-bold font-amiri tracking-wider truncate">
            {getHeaderTitle()}
          </h1>
        </div>
        <div className="flex gap-1.5 sm:gap-2.5 items-center flex-wrap">
          <button
            onClick={handleInstallClick}
            className="text-[11px] sm:text-xs bg-emerald-800/90 hover:bg-emerald-700 text-amber-50 px-2 sm:px-2.5 py-1.5 rounded-lg font-cairo flex items-center gap-1.5 border border-emerald-700/60 shadow-xs active:scale-95 transition-all whitespace-nowrap"
            title="تثبيت التطبيق على جهازك"
          >
            <Download className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="hidden sm:inline">{isInstalled ? 'التطبيق مثبت' : 'تثبيت التطبيق'}</span>
            <span className="sm:hidden">{isInstalled ? 'مثبت' : 'تثبيت'}</span>
          </button>
          <button
            id="dark-mode-toggle"
            className="text-[11px] sm:text-xs bg-emerald-800/90 hover:bg-emerald-700 text-amber-50 px-2 sm:px-2.5 py-1.5 rounded-lg font-cairo flex items-center gap-1.5 border border-emerald-700/60 shadow-xs active:scale-95 transition-all whitespace-nowrap"
            onClick={toggleDarkMode}
            title={isDarkMode ? "الوضع النهاري" : "الوضع المظلم"}
          >
            {isDarkMode ? (
              <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-amber-200 shrink-0" />
            )}
            <span>{isDarkMode ? "الوضع النهاري" : "الوضع المظلم"}</span>
          </button>
          {currentView === 'reader' && (
            <button
              id="header-bookmark-btn"
              className="text-[11px] sm:text-xs bg-emerald-800/90 hover:bg-emerald-700 text-amber-300 px-2 sm:px-2.5 py-1.5 rounded-lg font-cairo flex items-center gap-1.5 border border-emerald-700/60 shadow-xs active:scale-95 transition-all whitespace-nowrap"
              onClick={saveCurrentBookmark}
              title="حفظ العلامة"
            >
              <Bookmark
                className="w-3.5 h-3.5 text-amber-400 shrink-0"
                fill={isCurrentSurahBookmarked ? "currentColor" : "none"}
              />
              <span>حفظ العلامة</span>
            </button>
          )}
        </div>
      </header>

      {/* Juz / Hizb / Quarter Bar - fixed directly below header so it is never overlapped */}
      {currentView === 'reader' && currentSurah && activePosition && (
        <div
          id="reader-meta-bar"
          className="reader-meta-bar flex flex-wrap items-center justify-around gap-x-2.5 gap-y-1 text-xs sm:text-sm font-cairo font-bold"
          aria-label="موضع القراءة الحالي"
        >
          <span className="whitespace-nowrap">
            سورة <span style={{ color: 'var(--accent)' }}>{SURAH_NAMES[currentSurah.number - 1]}</span>
          </span>
          <span className="reader-meta-sep" aria-hidden="true" />
          <span className="whitespace-nowrap">
            الجزء <span style={{ color: 'var(--accent)' }}>{toArabicNumeral(activePosition.juz)}</span>
          </span>
          <span className="reader-meta-sep" aria-hidden="true" />
          <span className="whitespace-nowrap">
            الحزب <span style={{ color: 'var(--accent)' }}>{toArabicNumeral(activePosition.hizb)}</span>
          </span>
          <span className="reader-meta-sep" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {activePosition.quarterName}
          </span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 min-h-0 relative overflow-hidden bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cGF0aCBkPSJNMjAgMjBjNS41MjMgMCAxMC00LjQ3NyAxMC0xMHMtNC40NzctMTAtMTAtMTAtMTAtIGNwLTUuNTIzIDAtMTAtNC40NzctMTAtMTBzNC40NzctMQAxMC0xMCAxMCA0LjQ3NyAxMCAxMHYxMGgtMjB2LTEwaDIweiIgnZmlsbD0iIzE0NTMyZCIgZmlsbC1vcGFjaXR5PSIwLjAyIi8+PC9zdmc+')]">
        
        {/* Home View */}
        <section
          id="view-home"
          className={`view-section p-4 pb-28 ${currentView === 'home' ? 'active' : ''}`}
        >
          {/* خانة تثبيت التطبيق */}
          <div className="bg-gradient-to-l from-emerald-900 to-emerald-800 text-amber-50 rounded-xl p-4 mb-4 shadow-sm border border-emerald-700 flex flex-col sm:flex-row items-center justify-between gap-3 text-right">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-11 h-11 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-amber-100 flex items-center gap-2">
                  <span>خانة تثبيت التطبيق</span>
                  {isInstalled && (
                    <span className="text-[11px] bg-emerald-700 text-emerald-100 px-2 py-0.5 rounded-full border border-emerald-500 font-normal">
                      مثبت على جهازك ✓
                    </span>
                  )}
                </h3>
                <p className="text-xs text-emerald-100/80 mt-0.5">
                  ثبّت المصحف كبرنامج مستقل على شاشة هاتفك أو جهازك للوصول المباشر وقراءة القرآن والتفسير بدون إنترنت.
                </p>
              </div>
            </div>
            <button
              onClick={handleInstallClick}
              className="w-full sm:w-auto shrink-0 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-4 py-2 rounded-xl shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{isInstalled ? 'التطبيق مثبت ✓' : 'تثبيت التطبيق الآن'}</span>
            </button>
          </div>

          {/* Status Banner: Quran and Tafsir already offline without download */}
          <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-3.5 mb-5 shadow-sm flex items-center justify-between text-right">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <h3 className="font-bold text-emerald-900 text-sm">المصحف والتفسير مثبتان ويعملان بدون إنترنت</h3>
                <p className="text-xs text-emerald-800/80">جميع السور والتفسير الميسر ومعاني الكلمات متاحة 100% دون الحاجة للتحميل.</p>
              </div>
            </div>
          </div>

          <h2 className="text-emerald-800 font-bold text-lg mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 shrink-0" /> فهرس السور
          </h2>

          {/* Search box for surahs & ayahs (100% offline) */}
          <div className="index-search-wrapper mb-4">
            <Search className="w-4 h-4 index-search-icon shrink-0" aria-hidden="true" />
            <input
              id="index-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleAyahResults(50);
              }}
              placeholder="ابحث عن سورة أو آية أو كلمة... (مثال: الحي القيوم أو 2:255)"
              aria-label="ابحث عن سورة أو آية"
              className="index-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setVisibleAyahResults(50);
                }}
                aria-label="مسح البحث"
                className="index-search-clear shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {!searchResults ? (
            <div id="surah-list" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {SURAH_NAMES.map((name, index) => {
                const number = index + 1;
                return (
                  <div
                    key={number}
                    className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors"
                    onClick={() => openSurah(number)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold font-cairo border border-emerald-100">
                        {number}
                      </div>
                      <span className="font-amiri text-xl font-bold text-gray-800">{name}</span>
                    </div>
                    <ChevronLeft className="w-4 h-4 text-gray-400 shrink-0" />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-5">
              {searchResults.surahs.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-emerald-800 mb-2.5">
                    السور المطابقة ({toArabicNumeral(searchResults.surahs.length)})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {searchResults.surahs.map((s) => (
                      <div
                        key={s.number}
                        className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors"
                        onClick={() => openSurah(s.number)}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold font-cairo border border-emerald-100">
                            {s.number}
                          </div>
                          <span className="font-amiri text-xl font-bold text-gray-800">{s.name}</span>
                        </div>
                        <ChevronLeft className="w-4 h-4 text-gray-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold text-emerald-800 mb-2.5">
                  الآيات المطابقة ({toArabicNumeral(searchResults.ayahs.length)})
                </h3>
                {searchResults.ayahs.length === 0 ? (
                  <div className="bg-white rounded-xl border border-gray-100 p-5 text-center text-sm text-gray-500">
                    {searchResults.surahs.length > 0
                      ? 'لا توجد آيات مطابقة لهذا النص.'
                      : 'لا توجد نتائج مطابقة. جرّب كلمة أخرى أو رقم سورة وآية مثل 2:255.'}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {searchResults.ayahs.slice(0, visibleAyahResults).map((item) => {
                      const pos = getQuranPosition(item);
                      return (
                        <button
                          key={`${item.surahNumber}-${item.ayahNumber}`}
                          type="button"
                          onClick={() => openSurah(item.surahNumber, item.ayahNumber)}
                          className="w-full text-right bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-emerald-300 transition-colors cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-bold">
                            <span className="text-emerald-800">
                              سورة {item.surahName} • آية {toArabicNumeral(item.ayahNumber)}
                            </span>
                            {pos && (
                              <span className="text-gray-500 font-normal">
                                الجزء {toArabicNumeral(pos.juz)} • الحزب {toArabicNumeral(pos.hizb)}
                              </span>
                            )}
                          </div>
                          <p className="font-quran text-xl leading-loose text-gray-800 line-clamp-3">
                            {formatQuranDisplayText(item.text)}
                            <span className="ayah-end">{`\u06DD${toArabicNumeral(item.ayahNumber)}`}</span>
                          </p>
                        </button>
                      );
                    })}
                    {searchResults.ayahs.length > visibleAyahResults && (
                      <button
                        type="button"
                        onClick={() => setVisibleAyahResults(prev => prev + 50)}
                        className="w-full py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-sm cursor-pointer active:scale-[0.99] transition-transform"
                      >
                        عرض المزيد ({toArabicNumeral(searchResults.ayahs.length - visibleAyahResults)} آية متبقية)
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Reader View */}
        <section
          id="view-reader"
          className={`view-section px-4 pt-5 pb-24 ${currentView === 'reader' ? 'active' : ''}`}
        >
          {currentSurah && (
            <>
              <div id="surah-title-banner" className="surah-title-banner">
                <span className="surah-title-ornament" aria-hidden="true" />
                <h2 className="font-amiri font-bold text-2xl sm:text-3xl leading-snug">
                  سورة {SURAH_NAMES[currentSurah.number - 1]}
                </h2>
                <span className="surah-title-ornament" aria-hidden="true" />
              </div>

              {currentSurah.number !== 1 && currentSurah.number !== 9 && (
                <div id="bismillah-header" className="text-center mb-8 mt-1">
                  <h2 className="font-quran font-normal text-3xl leading-relaxed text-emerald-900 bg-emerald-50 py-3 rounded-xl border border-emerald-100 shadow-sm inline-block px-10">
                    بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                  </h2>
                </div>
              )}

              <div id="quran-content" className="quran-text pb-4">
                {currentSurah.ayahs.map(ayah => {
                  let text = ayah.text.trim();

                  // Slicing bismillah from ayah 1 if not Al-Fatiha or At-Tawbah
                  if (currentSurah.number !== 1 && currentSurah.number !== 9 && ayah.numberInSurah === 1) {
                    const bismillahVariants = [
                      "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
                      "بِسْمِ ٱللَّهِ ٱلرَّحْمَنِ ٱلرَّحِيمِ",
                      "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ",
                      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
                    ];
                    let matched = false;
                    for (const bism of bismillahVariants) {
                      if (text.startsWith(bism)) {
                        text = text.substring(bism.length).trim();
                        matched = true;
                        break;
                      }
                    }
                    if (!matched && text.startsWith("بِسْمِ")) {
                      const index = text.indexOf("الرَّحِيمِ");
                      if (index !== -1) {
                        text = text.substring(index + "الرَّحِيمِ".length).trim();
                      } else {
                        const indexAlternative = text.indexOf("ٱلرَّحِيمِ");
                        if (indexAlternative !== -1) {
                          text = text.substring(indexAlternative + "ٱلرَّحِيمِ".length).trim();
                        }
                      }
                    }
                  }

                  return (
                    <span
                      key={ayah.numberInSurah}
                      id={`ayah-${ayah.numberInSurah}`}
                      data-ayah={ayah.numberInSurah}
                      className="ayah-wrapper transition-colors duration-200 rounded px-1 cursor-pointer hover:bg-emerald-50/50"
                      onClick={() => openTafsirModal(currentSurah.number, ayah.numberInSurah)}
                      title="اضغط لعرض التفسير ومعاني الكلمات"
                    >
                      {formatQuranDisplayText(text)}{' '}
                      <span className="ayah-end">
                        {`\u06DD${toArabicNumeral(ayah.numberInSurah)}`}
                      </span>{' '}
                    </span>
                  );
                })}
              </div>

              <div className="flex justify-between mt-4 mb-10 border-t border-gray-200 pt-5">
                <button
                  id="btn-next-surah"
                  onClick={() => openSurah(currentSurah.number + 1)}
                  style={{ visibility: currentSurah.number < 114 ? 'visible' : 'hidden' }}
                  className="bg-emerald-100 text-emerald-900 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 active:bg-emerald-200"
                >
                  <ChevronRight className="w-4 h-4 shrink-0" /> السورة التالية
                </button>
                <button
                  id="btn-prev-surah"
                  onClick={() => openSurah(currentSurah.number - 1)}
                  style={{ visibility: currentSurah.number > 1 ? 'visible' : 'hidden' }}
                  className="bg-emerald-100 text-emerald-900 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 active:bg-emerald-200"
                >
                  السورة السابقة <ChevronLeft className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </>
          )}
        </section>

        {/* Dua View */}
        <section
          id="view-dua"
          className={`view-section p-4 ${currentView === 'dua' ? 'active' : ''}`}
        >
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
            <HandsPrayingIcon className="w-11 h-11 text-amber-500 mx-auto mb-4" />
            <h2 className="font-amiri text-3xl text-emerald-900 font-bold mb-6 border-b pb-4">دعاء ختم القرآن الكريم</h2>
            
            <div className="font-amiri text-2xl leading-loose text-gray-800 text-justify">
              <p className="mb-4">صَدَقَ اللهُ العَلِيُّ العَظِيْمُ، وَصَدَقَ رَسُوْلُهُ النَّبِيُّ الكَرِيْمُ، وَنَحْنُ عَلَى ذَلِكَ مِنَ الشَّاهِدِيْنَ.</p>
              <p className="mb-4 text-emerald-900 font-bold">اللَّهُمَّ ارْحَمْنِي بالقُرْءَانِ وَاجْعَلهُ لِي إِمَاماً وَنُوراً وَهُدًى وَرَحْمَةً.</p>
              <p className="mb-4">اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَانَسِيتُ وَعَلِّمْنِي مِنْهُ مَاجَهِلْتُ وَارْزُقْنِي تِلاَوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ وَاجْعَلْهُ لِي حُجَّةً يَارَبَّ العَالَمِينَ.</p>
              <p className="mb-4">اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ وَاجْعَلِ المَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ.</p>
              <p className="mb-4">اللَّهُمَّ إِنِّي أَسْأَلُكَ مُوجِبَاتِ رَحْمَتِكَ وَعَزَائِمِ مَغْفِرَتِكَ وَالسَّلاَمَةَ مِنْ كُلِّ إِثْمٍ وَالغَنِيمَةَ مِنْ كُلِّ بِرٍّ وَالفَوْزَ بِالجَنَّةِ وَالنَّجَاةَ مِنَ النَّارِ.</p>
              <p>رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ وَصَلَّى اللهُ عَلَى سَيِّدِنَا وَنَبِيِّنا مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ الأَخْيَارِ وَسَلَّمَ تَسليمَاً كَثِيراً.</p>
            </div>
          </div>
        </section>

      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full flex justify-around p-2 text-gray-500 z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.03)] pb-safe">
        <button
          onClick={() => setCurrentView('home')}
          id="tab-home"
          className={`flex flex-col items-center p-2 transition-colors flex-1 ${currentView === 'home' ? 'text-emerald-800' : 'text-gray-500'}`}
        >
          <BookMarked className="w-5 h-5 mb-1" />
          <span className="text-xs font-bold">الفهرس</span>
        </button>
        <button
          onClick={loadBookmark}
          className="flex flex-col items-center p-2 hover:text-emerald-800 transition-colors flex-1"
        >
          <Bookmark className="w-5 h-5 mb-1" fill="currentColor" />
          <span className="text-xs font-bold">العلامة</span>
        </button>
        <button
          onClick={() => setCurrentView('dua')}
          id="tab-dua"
          className={`flex flex-col items-center p-2 transition-colors flex-1 ${currentView === 'dua' ? 'text-emerald-800' : 'text-gray-500'}`}
        >
          <HandsPrayingIcon className="w-5 h-5 mb-1" />
          <span className="text-xs font-bold">دعاء الختم</span>
        </button>
      </nav>

      {/* Tafsir & Word Meanings Modal */}
      {isTafsirOpen && (
        <div
          id="tafsir-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[88vh] flex flex-col border border-gray-100 overflow-hidden text-right"
            style={{
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              borderColor: 'var(--border-color)'
            }}
          >
            {/* Header */}
            <div
              className="p-4 border-b flex justify-between items-center shrink-0"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base md:text-lg">التفسير ومعاني الكلمات</h3>
                  <p id="tafsir-surah-info" className="text-xs text-gray-500 font-cairo">
                    سورة {SURAH_NAMES[tafsirSurahNum - 1]} - الآية {toArabicNumeral(tafsirAyahNum)}
                    {tafsirPosition ? ` • الجزء ${toArabicNumeral(tafsirPosition.juz)} • الحزب ${toArabicNumeral(tafsirPosition.hizb)} • ${tafsirPosition.quarterName}` : ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTafsirFontSizeIdx(prev => (prev + 1) % tafsirFontSizes.length)}
                  className="w-8 h-8 rounded-lg border flex items-center justify-center text-sm active:scale-95 transition-transform"
                  style={{ borderColor: 'var(--border-color)' }}
                  title="تغيير حجم الخط"
                >
                  <Type className="w-4 h-4" />
                </button>
                <button
                  onClick={closeTafsirModal}
                  className="px-3 h-8 rounded-lg border flex items-center justify-center text-xs font-bold font-cairo active:scale-95 transition-transform"
                  style={{ borderColor: 'var(--border-color)' }}
                  title="إغلاق"
                >
                  إغلاق
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
              {/* Ayah Card */}
              <div
                className="p-4 rounded-xl text-center"
                style={{
                  backgroundColor: 'rgba(217, 119, 6, 0.08)',
                  borderColor: 'rgba(217, 119, 6, 0.25)',
                  borderWidth: '1px'
                }}
              >
                <span className="text-xs font-bold text-amber-700 block mb-1">الآية الكريمة</span>
                <p id="tafsir-ayah-text" className="font-quran font-normal text-xl sm:text-2xl leading-[2.3]">
                  ﴿ {formatQuranDisplayText(tafsirAyahCleanText)} ﴾
                </p>
              </div>

              {/* Word Meanings Section */}
              {extractedWords.length > 0 && (
                <div id="tafsir-words-section" className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <h4 className="font-bold text-sm text-emerald-800">معاني الكلمات والمفردات الغريبة:</h4>
                  </div>
                  <div id="tafsir-words-list" className="space-y-2">
                    {extractedWords.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-2.5 rounded-lg border text-sm"
                        style={{
                          borderColor: 'var(--border-color)',
                          backgroundColor: 'var(--card-bg)'
                        }}
                      >
                        <span className="font-bold text-amber-700 font-amiri text-base shrink-0">
                          ({item.word}):
                        </span>
                        <span className="leading-normal">{item.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Public-Domain Vocabulary Book: Al-Tibyan fi Tafsir Gharib Al-Quran (Ibn al-Ha'im, d. 815 AH) */}
              <div id="tafsir-gharib-section" className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                    <h4 className="font-bold text-sm gharib-heading">
                      مفردات الآية (التبيان في تفسير غريب القرآن):
                    </h4>
                  </div>
                  <span className="text-[11px] text-gray-500">ابن الهائم (ت ٨١٥ هـ) — بدون حقوق ملكية</span>
                </div>
                <div
                  id="tafsir-gharib-text"
                  className={`font-amiri ${tafsirFontSizes[tafsirFontSizeIdx]} leading-relaxed p-4 rounded-xl border whitespace-pre-line`}
                  style={{
                    borderColor: 'rgba(217, 119, 6, 0.3)',
                    backgroundColor: 'rgba(217, 119, 6, 0.05)'
                  }}
                >
                  {currentAyahGharib
                    ? renderGharibText(currentAyahGharib)
                    : 'لا توجد مفردات غريبة مسجّلة لهذه الآية في كتاب التبيان في تفسير غريب القرآن لابن الهائم.'}
                </div>
              </div>

              {/* Tafsir Al-Muyassar Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <h4 className="font-bold text-sm text-emerald-800">التفسير الميسر:</h4>
                  </div>
                  <span className="text-[11px] text-gray-500">مجمع الملك فهد</span>
                </div>
                <div
                  id="tafsir-content-text"
                  className={`font-amiri ${tafsirFontSizes[tafsirFontSizeIdx]} leading-relaxed p-4 rounded-xl border`}
                  style={{
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'rgba(20, 83, 45, 0.04)'
                  }}
                  dangerouslySetInnerHTML={{
                    __html: currentAyahTafsir.replace(
                      /\(([^)]+)\)/g,
                      '<span class="font-bold text-emerald-800 bg-emerald-100/60 px-1.5 py-0.5 rounded mx-0.5">($1)</span>'
                    )
                  }}
                />
              </div>
            </div>

            {/* Actions Bar */}
            <div
              className="p-3 border-t flex justify-between items-center gap-2 shrink-0"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--card-bg)'
              }}
            >
              <button
                id="btn-tafsir-prev"
                onClick={() => navigateTafsir(-1)}
                disabled={tafsirAyahNum <= 1}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 flex items-center gap-1 active:scale-95 disabled:opacity-40"
              >
                <ChevronRight className="w-3.5 h-3.5 shrink-0" /> الآية السابقة
              </button>
              <button
                onClick={handleCopyTafsir}
                className="px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 active:scale-95"
                style={{ borderColor: 'var(--border-color)' }}
              >
                {copiedTafsir ? (
                  <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{copiedTafsir ? 'تم النسخ!' : 'نسخ التفسير'}</span>
              </button>
              <button
                id="btn-tafsir-next"
                onClick={() => navigateTafsir(1)}
                disabled={Boolean(tafsirSurahData && tafsirAyahNum >= tafsirSurahData.numberOfAyahs)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 flex items-center gap-1 active:scale-95 disabled:opacity-40"
              >
                الآية التالية <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Install Guide Modal (دليل تثبيت التطبيق) */}
      {isInstallModalOpen && (
        <div
          id="install-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsInstallModalOpen(false);
          }}
        >
          <div
            className="w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-fadeIn text-right"
            style={{
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              borderColor: 'var(--border-color)'
            }}
          >
            {/* Modal Header */}
            <div className="bg-emerald-900 text-amber-50 p-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center border border-amber-400/30">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-lg font-cairo">تثبيت تطبيق القرآن الكريم</h3>
                  <p className="text-[11px] text-amber-200/80">تشغيل كتطبيق مستقل على هاتفك أو حاسوبك بدون إنترنت</p>
                </div>
              </div>
              <button
                onClick={() => setIsInstallModalOpen(false)}
                className="text-amber-100 hover:text-white p-1 active:scale-95 transition-transform"
                title="إغلاق"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 text-sm font-cairo">
              {/* Iframe Preview Notice */}
              {isInIframe && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200">
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm mb-1">لماذا لا تظهر نافذة التثبيت التلقائية هنا؟</h4>
                      <p className="text-xs leading-relaxed opacity-90">
                        لأن التطبيق معروض حالياً داخل <strong>نافذة معاينة تجريبية (iframe)</strong>، وأنظمة الحماية في المتصفحات تمنع طلب التثبيت التلقائي داخل النوافذ المضمنة. للتشغيل والتثبيت الكامل، افتح الرابط مباشرة في متصفحك.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          onClick={handleCopyAppUrl}
                          className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
                        >
                          {copiedAppUrl ? (
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{copiedAppUrl ? 'تم نسخ الرابط' : 'نسخ رابط التطبيق'}</span>
                        </button>
                        <a
                          href={window.location.href}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg border border-amber-600/40 text-amber-900 dark:text-amber-100 hover:bg-amber-500/20 font-bold text-xs flex items-center gap-1.5 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          <span>فتح في نافذة مستقلة</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Direct Install prompt button if available */}
              {isInstallable && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
                  <p className="font-bold text-emerald-900 dark:text-emerald-200 mb-2.5 text-sm">
                    متصفحك يدعم التثبيت المباشر بنقرة واحدة!
                  </p>
                  <button
                    onClick={async () => {
                      const res = await install();
                      if (res) {
                        setIsInstallModalOpen(false);
                        showToast('تم بدء تثبيت التطبيق بنجاح!', 'success');
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-amber-50 font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Download className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>تثبيت التطبيق الآن على الجهاز</span>
                  </button>
                </div>
              )}

              {/* Steps for iOS Safari */}
              <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-color)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <AppleIcon className="w-5 h-5 text-emerald-800 dark:text-emerald-400 shrink-0" />
                  <h4 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">
                    طريقة التثبيت على أجهزة آيفون وآيباد (iOS Safari)
                  </h4>
                </div>
                <div className="space-y-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ١
                    </span>
                    <p>
                      افتح التطبيق في متصفح <strong>Safari</strong> ثم اضغط على زر <strong>المشاركة <Share className="w-3.5 h-3.5 inline mx-1 text-emerald-700 dark:text-emerald-400" /></strong> أسفل الشاشة.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ٢
                    </span>
                    <p>
                      مرر القائمة للأسفل واختر <strong>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen <PlusSquare className="w-3.5 h-3.5 inline mx-1 text-emerald-700 dark:text-emerald-400" />)</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ٣
                    </span>
                    <p>
                      اضغط <strong>إضافة (Add)</strong> في أعلى اليمين. سيظهر تطبيق «مصحف النور» كأيقونة على هاتفك ويعمل كاملاً بدون إنترنت.
                    </p>
                  </div>
                </div>
              </div>

              {/* Steps for Android / Chrome / Edge */}
              <div className="p-4 rounded-xl border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-color)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <AndroidIcon className="w-5 h-5 text-emerald-800 dark:text-emerald-400 shrink-0" />
                  <h4 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">
                    طريقة التثبيت على أجهزة أندرويد والكمبيوتر (Chrome / Edge)
                  </h4>
                </div>
                <div className="space-y-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ١
                    </span>
                    <p>
                      اضغط على قائمة المتصفح <strong>(ثلاث نقاط ⋮)</strong> في أعلى الزاوية.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ٢
                    </span>
                    <p>
                      اختر <strong>«تثبيت التطبيق» (Install app)</strong> أو <strong>«إضافة إلى الشاشة الرئيسية»</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ٣
                    </span>
                    <p>
                      أكد التثبيت، وسيفتح التطبيق بدون أشرطة المتصفح ويعمل تلقائياً بدون اتصال.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              className="p-3.5 border-t flex items-center justify-between gap-3 shrink-0"
              style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--card-bg)' }}
            >
              <button
                onClick={handleCopyAppUrl}
                className="px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 active:scale-95 transition-colors"
                style={{ borderColor: 'var(--border-color)' }}
              >
                {copiedAppUrl ? (
                  <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{copiedAppUrl ? 'تم النسخ' : 'نسخ الرابط'}</span>
              </button>
              <button
                onClick={() => setIsInstallModalOpen(false)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-800 hover:bg-emerald-700 text-white active:scale-95 transition-colors"
              >
                حسناً، فهمت
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Alert */}
      <div
        id="toast"
        className={`${toast.visible ? 'show' : ''} bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg font-cairo text-sm flex items-center gap-3`}
      >
        {toast.type === 'success' ? (
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
        ) : toast.type === 'error' ? (
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
        ) : (
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
        )}
        <span id="toast-message">{toast.message}</span>
      </div>
    </div>
  );
}
