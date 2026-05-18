import { useState, useEffect, useCallback } from "react";
import type { NewsArticle } from "../types/news.types";
import { COUNTRY_CONFIG, NEARBY_COUNTRIES_MAP, LANGUAGE_TO_COUNTRY, LOCALE_TO_COUNTRY } from "../utils/constants";
import { TRANSLATIONS } from "../utils/translations";
import { normaliseArticles } from "../utils/news.utils";
import Navbar from "../components/layout/Navbar";
import CountryTabs from "../components/layout/CountryTabs";
import NewsFeed from "../components/news/NewsFeed";



export default function NewsHomePage() {

  const [homeCountry] = useState(() => {
    const saved = localStorage.getItem("home_country");
    if (saved) return saved;

    const fullLocale = navigator.language;
    const browserLang = fullLocale.split("-")[0];

    const detected = LOCALE_TO_COUNTRY[fullLocale] ||
      LANGUAGE_TO_COUNTRY[browserLang] ||
      "United Kingdom";

    localStorage.setItem("home_country", detected);
    return detected;
  });

  const [activeCountry, setActiveCountry] = useState(
    () => localStorage.getItem("active_country") || homeCountry
  );

  const homeNeighbors = (NEARBY_COUNTRIES_MAP[homeCountry] || [])
    .slice(0, 5);
  
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const homeConfig = COUNTRY_CONFIG[homeCountry];
    document.documentElement.dir = homeConfig?.dir === "rtl" ? "rtl" : "ltr";
    localStorage.setItem("active_country", activeCountry);

    // Set dynamic accent color based on active country
    const activeConfig = COUNTRY_CONFIG[activeCountry];
    const accentColor = activeConfig?.color || "#52C77A";
    document.documentElement.style.setProperty('--country-accent', accentColor);
  }, [activeCountry, homeCountry]);

  const fetchNews = useCallback(async (isRefresh = false, offset = 0) => {
    if (isRefresh || offset > 0) setRefreshing(true);
    else { setLoading(true); setError(null); }

    const config = COUNTRY_CONFIG[activeCountry];
    const country = config?.country ?? COUNTRY_CONFIG[homeCountry]?.country ?? "GB";
    const lang = COUNTRY_CONFIG[homeCountry]?.lang ?? "en";
    const limit = 6;

    try {
      const baseUrl = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${baseUrl}/api/news?lang=${lang}&country=${country}&offset=${offset}&limit=${limit}&t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Server returned ${res.status}`);
      }
      
      const json = await res.json();
      if (json.status === "error") throw new Error(json.message);
      const tForFetch = TRANSLATIONS[lang as keyof typeof TRANSLATIONS] || TRANSLATIONS.en;
      const raw = Array.isArray(json) ? json : json.data ?? [];
      const normalized = normaliseArticles(raw, tForFetch);
      
      if (offset > 0) {
        setArticles(prev => {
          const combined = [...prev, ...normalized];
          const seen = new Set<string>();
          const unique = combined.filter(item => {
            if (seen.has(item.link)) return false;
            seen.add(item.link);
            return true;
          });
          setVisibleCount(unique.length);
          return unique;
        });
      } else {
        const seen = new Set<string>();
        const unique = normalized.filter(item => {
          if (seen.has(item.link)) return false;
          seen.add(item.link);
          return true;
        });
        setArticles(unique);
        setVisibleCount(unique.length);
      }
      setHasMore(normalized.length === limit);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [activeCountry, homeCountry]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchNews();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchNews]);

  const uiLang = COUNTRY_CONFIG[homeCountry]?.lang ?? "en";
  const t = TRANSLATIONS[uiLang as keyof typeof TRANSLATIONS] || TRANSLATIONS.en;

  return (
    <div className="font-sans">
      <Navbar activeCountry={activeCountry} homeCountry={homeCountry} />

      <main className="py-10">
        <div className="container flex flex-col gap-8">

          <CountryTabs
            homeCountry={homeCountry}
            homeNeighbors={homeNeighbors}
            activeCountry={activeCountry}
            onSelect={setActiveCountry}
            label={t.yourRegion || "Your Region"}
            backLabel={t.backToDefault.replace("{country}", (t as typeof TRANSLATIONS.en).countryNames?.[homeCountry as keyof typeof TRANSLATIONS.en.countryNames] || homeCountry)}
            t={t}
          />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
            <NewsFeed
              articles={articles}
              visibleArticles={articles.slice(0, visibleCount)}
              loading={loading}
              error={error}
              refreshing={refreshing}
              activeCountry={activeCountry}
              homeCountry={homeCountry}
              t={t}
              onRefresh={() => fetchNews(true)}
              onShowMore={() => fetchNews(false, articles.length)}
              onRetry={() => fetchNews()}
              hasMore={hasMore}
            />
          
          </div>

        </div>
      </main>

      <footer>
        <div className="container">
          <p className="text-center text-sm leading-5 text-text py-6 lg:py-8 border-t border-border">
            {t.footerText || "© 2026 News"}
          </p>
        </div>
      </footer>
    </div>
  );
}
