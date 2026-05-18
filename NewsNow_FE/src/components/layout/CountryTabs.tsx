import { BackIcon } from "../../icons";
import { TRANSLATIONS } from "../../utils/translations";

interface CountryTabsProps {
  homeCountry: string;
  homeNeighbors: string[];
  activeCountry: string;
  onSelect: (c: string) => void;
  label: string;
  backLabel: string;
  t: typeof TRANSLATIONS.en;
}

const CountryTabs = ({
  homeCountry,
  homeNeighbors,
  activeCountry,
  onSelect,
  label,
  backLabel,
  t,
}: CountryTabsProps) => (
  <div className="flex items-start min-h-11 lg:items-center flex-col lg:flex-row gap-2.5">
    <h6 className="text-base font-extrabold leading-6 whitespace-nowrap text-main-400 uppercase order-2 lg:order-1">
      {label}:
    </h6>

    <div className="flex items-center gap-2 overflow-x-auto order-3 lg:order-2 w-full lg:w-auto">
      {[homeCountry, ...homeNeighbors].map((c) => (
        <button
          key={c}
          onClick={() => onSelect(c)}
          className={`text-sm leading-5 cursor-pointer font-semibold px-4 lg:px-5 py-2 rounded-full whitespace-nowrap border shadow-[0px_0px_12px_0px_rgba(82,199,122,0.15)] transition-all ${
            activeCountry === c
              ? "bg-main-400 border-main-400 text-main-900 hover:border-main-300 hover:text-main-900 hover:bg-main-500"
              : "bg-main-800 border-border text-white hover:border-main-400 hover:text-white hover:bg-main-700"
          }`}
        >
          {t.countryNames?.[c as keyof typeof t.countryNames] || c}
        </button>
      ))}
    </div>

    {activeCountry !== homeCountry && (
      <button className="text-sm leading-5 cursor-pointer font-semibold px-4 lg:px-5 py-2 rounded-full whitespace-nowrap border shadow-[0px_0px_12px_0px_rgba(82,199,122,0.15)] transition-all bg-main-400 border-main-400 text-main-900 hover:border-main-300 hover:text-main-900 hover:bg-main-500 lg:ms-auto order-1 lg:order-3" onClick={() => onSelect(homeCountry)}>
        <span className="flex items-center gap-2"><BackIcon /> {backLabel}</span>
      </button>
    )}
  </div>
);

export default CountryTabs;
