import { useState, useEffect } from 'react';

/** True inside the OCCTA customer app from Google Play / the App Store (mobile/customer). */
export const isNativeCustomerApp = () =>
  typeof navigator !== 'undefined' && /\bOCCTAApp\//.test(navigator.userAgent);

/** True inside the OCCTA Admin staff app (mobile/admin). */
export const isNativeAdminApp = () =>
  typeof navigator !== 'undefined' && /\bOCCTAAdminApp\//.test(navigator.userAgent);

export const useAppMode = () => {
  const [isAppMode, setIsAppMode] = useState(() => isNativeCustomerApp());

  useEffect(() => {
    // Check if running as installed PWA (standalone mode)
    const checkAppMode = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      const isIOSStandalone = (window.navigator as any).standalone === true;
      const isInWebAppiOS = (window.navigator as any).standalone;
      
      setIsAppMode(isStandalone || isIOSStandalone || isInWebAppiOS || isNativeCustomerApp());
    };

    checkAppMode();

    // Listen for display mode changes
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsAppMode(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return { isAppMode };
};
