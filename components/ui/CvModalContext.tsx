"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { CvModal } from "./CvModal";

interface CvModalContextType {
  isOpen: boolean;
  openCvModal: () => void;
  closeCvModal: () => void;
}

const CvModalContext = createContext<CvModalContextType | undefined>(undefined);

export function CvModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCvModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeCvModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <CvModalContext.Provider value={{ isOpen, openCvModal, closeCvModal }}>
      {children}
      <CvModal isOpen={isOpen} onClose={closeCvModal} />
    </CvModalContext.Provider>
  );
}

export function useCvModal() {
  const context = useContext(CvModalContext);
  if (!context) {
    throw new Error("useCvModal must be used within a CvModalProvider");
  }
  return context;
}
