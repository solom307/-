import { useState, useEffect, useCallback, useRef } from 'react';

export function useWakeLock() {
  const [isActive, setIsActive] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('quran_wake_lock_enabled');
      return saved !== null ? JSON.parse(saved) : true; // Default ON so reciter's screen doesn't turn off
    } catch {
      return true;
    }
  });
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  // Check support
  useEffect(() => {
    if (typeof window !== 'undefined' && !('wakeLock' in navigator)) {
      setIsSupported(false);
    }
  }, []);

  const requestWakeLock = useCallback(async () => {
    if (typeof window === 'undefined' || !('wakeLock' in navigator)) {
      setIsSupported(false);
      return false;
    }

    try {
      if (wakeLockRef.current !== null && !wakeLockRef.current.released) {
        return true;
      }
      const sentinel = await navigator.wakeLock.request('screen');
      wakeLockRef.current = sentinel;

      sentinel.addEventListener('release', () => {
        wakeLockRef.current = null;
      });

      setErrorMsg(null);
      return true;
    } catch (err: unknown) {
      const error = err as Error;
      console.warn('Wake Lock request failed:', error.message);
      setErrorMsg(error.message);
      return false;
    }
  }, []);

  const releaseWakeLock = useCallback(async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
      } catch (err) {
        console.warn('Wake lock release error:', err);
      }
      wakeLockRef.current = null;
    }
  }, []);

  const toggleWakeLock = useCallback(async () => {
    const nextState = !isActive;
    setIsActive(nextState);
    try {
      localStorage.setItem('quran_wake_lock_enabled', JSON.stringify(nextState));
    } catch {}

    if (nextState) {
      await requestWakeLock();
    } else {
      await releaseWakeLock();
    }
  }, [isActive, requestWakeLock, releaseWakeLock]);

  // Request lock when active
  useEffect(() => {
    if (isActive && isSupported) {
      requestWakeLock();
    } else {
      releaseWakeLock();
    }

    return () => {
      releaseWakeLock();
    };
  }, [isActive, isSupported, requestWakeLock, releaseWakeLock]);

  // Re-acquire when visibility changes back to visible
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (isActive && isSupported && document.visibilityState === 'visible') {
        await requestWakeLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isActive, isSupported, requestWakeLock]);

  return {
    isSupported,
    isActive,
    errorMsg,
    toggleWakeLock,
    requestWakeLock,
    releaseWakeLock,
  };
}
