'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { AuthModals } from '@/components/auth-modals';
type LandingAuthContextValue = {
  openLogin: () => void;
  openSignup: () => void;
};

const defaultValue: LandingAuthContextValue = {
  openLogin: () => {},
  openSignup: () => {},
};

const LandingAuthContext =
  createContext<LandingAuthContextValue>(defaultValue);

export function LandingAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const openLogin = useCallback(() => { setAuthMode('login'); setAuthOpen(true); }, []);
  const openSignup = useCallback(() => { setAuthMode('signup'); setAuthOpen(true); }, []);
  const value = useMemo(
    () => ({ openLogin, openSignup }),
    [openLogin, openSignup],
  );

  return (
    <LandingAuthContext.Provider value={value}>
      {children}
      <AuthModals open={authOpen} onOpenChange={setAuthOpen} mode={authMode} onModeChange={setAuthMode} />
    </LandingAuthContext.Provider>
  );
}

export function useLandingAuth() {
  return useContext(LandingAuthContext);
}
