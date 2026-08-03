/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Abderrahman Ait Taleb | Full-Stack Developer",
    template: "%s | Abderrahman Ait Taleb",
  },
  description:
    "Full-stack developer portfolio for Abderrahman Ait Taleb, featuring PHP, WordPress, Laravel, Java, Docker, email deliverability, and responsive web projects.",
  keywords: [
    "Full-stack developer",
    "Django developer",
    "PHP developer",
    "WordPress developer",
    "Next.js developer",
    "Docker",
    "SQL",
  ],
  authors: [{ name: "Abderrahman Ait Taleb" }],
  openGraph: {
    title: "Abderrahman Ait Taleb | Full-Stack Developer",
    description:
      "Scalable digital solutions built from CMS and backend architecture to deployment.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(() => {
  const storageKey = "portfolio-theme";
  const savedTheme = localStorage.getItem(storageKey);
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : preferredTheme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();
`;

const langInitScript = `
(() => {
  const storageKey = "portfolio-lang";
  const savedLang = localStorage.getItem(storageKey);
  const lang = savedLang === "fr" || savedLang === "ar" ? savedLang : "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <Script
          id="lang-init-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: langInitScript }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Tajawal:wght@400;500;700;800&family=Courier+Prime&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
