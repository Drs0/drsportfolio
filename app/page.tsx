import { getSocialsWithIconContent } from "@/components/ui/Socials";
import { CvModalProvider } from "@/components/ui/CvModalContext";
import { LanguageProvider } from "@/components/ui/LanguageContext";
import { PortfolioView } from "@/components/PortfolioView";

export default async function Home() {
  const socials = await getSocialsWithIconContent();

  return (
    <LanguageProvider>
      <CvModalProvider>
        <PortfolioView socials={socials} />
      </CvModalProvider>
    </LanguageProvider>
  );
}
