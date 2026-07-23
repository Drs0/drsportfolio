"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CvOption {
  id: string;
  code: string;
  languageKey: "englishTitle" | "arabicTitle" | "frenchTitle";
  filePath: string;
  filename: string;
  isPlaceholder?: boolean;
}

const cvOptions: CvOption[] = [
  {
    id: "en",
    code: "EN",
    languageKey: "englishTitle",
    filePath: "/abderrahman-ait-taleb-cv-en.pdf",
    filename: "Abderrahman_Ait_Taleb_CV_EN.pdf",
  },
  {
    id: "ar",
    code: "AR",
    languageKey: "arabicTitle",
    filePath: "/abderrahman-ait-taleb-cv-ar.pdf",
    filename: "Abderrahman_Ait_Taleb_CV_AR.pdf",
  },
  {
    id: "fr",
    code: "FR",
    languageKey: "frenchTitle",
    filePath: "/abderrahman-ait-taleb-cv-fr.pdf",
    filename: "Abderrahman_Ait_Taleb_CV_FR.pdf",
  },
];

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const { t } = useLanguage();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Close modal on Escape key press
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleDownload(option: CvOption) {
    setDownloadingId(option.id);

    // Trigger download via anchor element
    const link = document.createElement("a");
    link.href = option.filePath;
    link.download = option.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Subtle user feedback reset
    setTimeout(() => {
      setDownloadingId(null);
    }, 1200);
  }

  return (
    <div
      className="cv-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div
        className="cv-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="cv-modal-header">
          <div className="cv-modal-header__icon">
            <span className="material-symbols" aria-hidden="true">
              description
            </span>
          </div>
          <div className="cv-modal-header__text">
            <h2 id="cv-modal-title">{t.cvModal.title}</h2>
            <p>{t.cvModal.subtitle}</p>
          </div>
          <button
            className="cv-modal-close"
            onClick={onClose}
            type="button"
            aria-label="Close dialog"
          >
            <span className="material-symbols" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="cv-modal-body">
          <div className="cv-options-list">
            {cvOptions.map((option) => {
              const isDownloading = downloadingId === option.id;
              const title = t.cvModal[option.languageKey];
              return (
                <div
                  key={option.id}
                  className={`cv-option-card ${option.isPlaceholder ? "is-placeholder" : ""
                    }`}
                  onClick={() => handleDownload(option)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleDownload(option);
                    }
                  }}
                >
                  <div className="cv-option-lang-pill">
                    {option.code}
                  </div>
                  <div className="cv-option-info">
                    <div className="cv-option-title-row">
                      <h3>{title}</h3>
                      <span className={`cv-badge ${option.isPlaceholder ? "cv-badge--secondary" : "cv-badge--primary"}`}>
                        {option.isPlaceholder ? "Placeholder" : t.cvModal.badgeAvailable}
                      </span>
                    </div>
                    <p>{t.cvModal.resumeSubtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="cv-option-download-btn"
                    aria-label={`Download ${title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(option);
                    }}
                  >
                    <span className="material-symbols" aria-hidden="true">
                      {isDownloading ? "check_circle" : "download"}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* <footer className="cv-modal-footer">
          <p className="cv-modal-note">
            <span className="material-symbols" aria-hidden="true">
              info
            </span>
            {t.cvModal.note}
          </p>
        </footer> */}
      </div>
    </div>
  );
}
