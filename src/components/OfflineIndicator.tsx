import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { WifiOff, CheckCircle2 } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <aside
      aria-label="حالة الاتصال"
      className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-xl bg-stone-900/90 text-stone-100 border border-stone-800 px-3.5 py-2 text-xs font-medium shadow-xl backdrop-blur-md"
    >
      <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
      <span>يعمل بدون إنترنت — جميع السور متاحة دون انقطاع</span>
      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
    </aside>
  );
};
