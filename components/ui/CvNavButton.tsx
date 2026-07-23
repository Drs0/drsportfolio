"use client";

import { useCvModal } from "./CvModalContext";
import { useLanguage } from "./LanguageContext";

export function CvNavButton() {
  const { openCvModal } = useCvModal();
  const { t } = useLanguage();

  return (
    <button
      className="nav-download"
      type="button"
      onClick={openCvModal}
      aria-label={t.nav.downloadCv}
    >
      <span className="material-symbols" aria-hidden="true">
        download
      </span>
      {t.nav.cv}
    </button>
  );
}
