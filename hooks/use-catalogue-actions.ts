'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useLandingAuth } from '@/contexts/LandingAuthContext';

export function useCatalogueActions() {
  const { user } = useAuth();
  const { openSignup } = useLandingAuth();

  async function download(url: string, filename: string) {
    if (!user) return openSignup();
    try {
      const params = new URLSearchParams({url, filename});
      const response = await fetch('/api/download?' + params, {
        headers: { Authorization: 'Bearer ' + await user.getIdToken() },
      });
      if (!response.ok) throw new Error('Download unavailable');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(await response.blob());
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    } catch {
      window.alert('Download unavailable. Please try again.');
    }
  }

  function shop(url?: string) {
    if (!user) return openSignup();
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  }
  return {download, shop};
}
