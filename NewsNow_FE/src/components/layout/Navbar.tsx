import { useState } from "react";
import { RadioIcon } from "../../icons";
import NewsBulletinModal from "../news/NewsBulletinModal";
import { COUNTRY_CONFIG } from "../../utils/constants";
import { TRANSLATIONS } from "../../utils/translations";

export default function Navbar({ activeCountry = "United Kingdom", homeCountry = "United Kingdom" }: { activeCountry?: string; homeCountry?: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const homeConfig = COUNTRY_CONFIG[homeCountry];
  const lang = homeConfig?.lang ?? "en";
  const t = TRANSLATIONS[lang as keyof typeof TRANSLATIONS] || TRANSLATIONS.en;

  return (
    <>
    <header className="bg-main-900 border-b border-border sticky top-0 z-50 py-3.5">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-3 lg:gap-4">
          <div className="flex items-center gap-1 lg:gap-1.5">
            <span className="text-[15px] lg:text-[22px] leading-6 lg:leading-7 font-extrabold text-title"><span className="text-main-600">News Now</span></span>
          </div>
          <div className="flex items-center gap-1.5 text-white">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
            <span className="text-sm lg:text-base font-semibold">{t.live} · {activeCountry}</span>
          </div>
        </div>
          <button className="button" onClick={() => setIsModalOpen(true)}>
          <span><RadioIcon /> {t.newsBulletin}</span>
        </button>
      </div>
    </header>

      <NewsBulletinModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        activeCountry={activeCountry}
        homeCountry={homeCountry}
      />

</>
  );
}