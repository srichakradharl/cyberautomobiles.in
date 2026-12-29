import React, { createContext, useCallback, useContext, useState } from 'react';

interface EnquiryState {
  isOpen: boolean;
  defaultSubject: string;
  defaultCategory: string;
}

interface EnquiryContextValue extends EnquiryState {
  openEnquiry: (options?: { subject?: string; category?: string }) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<EnquiryState>({
    isOpen: false,
    defaultSubject: '',
    defaultCategory: 'Dealer Partnership',
  });

  const openEnquiry = useCallback((options?: { subject?: string; category?: string }) => {
    setState({
      isOpen: true,
      defaultSubject: options?.subject ?? '',
      defaultCategory: options?.category ?? 'Dealer Partnership',
    });
  }, []);

  const closeEnquiry = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <EnquiryContext.Provider value={{ ...state, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
};

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used inside EnquiryProvider');
  }
  return ctx;
}
