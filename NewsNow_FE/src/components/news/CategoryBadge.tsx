import { CATEGORY_COLORS } from "../../utils/constants";
import { TRANSLATIONS } from "../../utils/translations";

export default function CategoryBadge({ cat, lang = "en" }: { cat: string, lang?: string }) {
  const normalizedCat = cat.charAt(0).toUpperCase() + cat.slice(1).toLowerCase();
  const t = TRANSLATIONS[lang as keyof typeof TRANSLATIONS] || TRANSLATIONS.en;
  const localizedCat = (t as typeof TRANSLATIONS.en).categories?.[normalizedCat as keyof typeof TRANSLATIONS.en.categories] || normalizedCat;
  
  return (
    <span className={`text-sm leading-5 font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[normalizedCat] ?? CATEGORY_COLORS["General"]}`}>
    {localizedCat}
  </span>
  );
}