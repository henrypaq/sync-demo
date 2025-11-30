'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DemoContextType {
  isDemoEnabled: boolean;
  toggleDemo: () => void;
  hasShownCallAnimation: boolean;
  hasShownJobAnimation: boolean;
  markCallAnimationShown: () => void;
  markJobAnimationShown: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [isDemoEnabled, setIsDemoEnabled] = useState(false);
  const [hasShownCallAnimation, setHasShownCallAnimation] = useState(false);
  const [hasShownJobAnimation, setHasShownJobAnimation] = useState(false);

  // Load demo state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('demoEnabled');
    if (saved === 'true') {
      setIsDemoEnabled(true);
    }
  }, []);

  // Save demo state to localStorage
  useEffect(() => {
    localStorage.setItem('demoEnabled', isDemoEnabled.toString());
  }, [isDemoEnabled]);

  const toggleDemo = () => {
    setIsDemoEnabled(prev => !prev);
    // Reset animation flags when toggling
    setHasShownCallAnimation(false);
    setHasShownJobAnimation(false);
  };

  const markCallAnimationShown = () => {
    setHasShownCallAnimation(true);
  };

  const markJobAnimationShown = () => {
    setHasShownJobAnimation(true);
  };

  return (
    <DemoContext.Provider
      value={{
        isDemoEnabled,
        toggleDemo,
        hasShownCallAnimation,
        hasShownJobAnimation,
        markCallAnimationShown,
        markJobAnimationShown,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
}


