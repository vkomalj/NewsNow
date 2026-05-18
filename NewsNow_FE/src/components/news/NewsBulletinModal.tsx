import { useState, useEffect, useCallback } from "react";
import {
  XIcon,
  PlayIcon,
  PauseIcon,
  SkipBackIcon,
  SkipForwardIcon,
  RadioIcon,
  VisualizerIcon,
} from "../../icons";
import { COUNTRY_CONFIG, VOICE_LANG_MAP } from "../../utils/constants";
import { TRANSLATIONS } from "../../utils/translations";
import { normaliseArticles } from "../../utils/news.utils";
import type { NewsArticle } from "../../types/news.types";
import { useSpeechSynthesis } from "../../hooks/useSpeechSynthesis";
import { fetchNews } from "../../services/news.service";

interface NewsBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCountry: string;
  homeCountry: string;
}

export default function NewsBulletinModal({ isOpen, onClose, activeCountry, homeCountry }: NewsBulletinModalProps) {
  const homeConfig = COUNTRY_CONFIG[homeCountry];
  const lang = homeConfig?.lang ?? "en";
  const t = TRANSLATIONS[lang as keyof typeof TRANSLATIONS] || TRANSLATIONS.en;

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [status, setStatus] = useState(t.preparingBroadcast);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const { speak, stop } = useSpeechSynthesis();

  //  Data Fetching 
  const loadNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    // Support both main countries (in config) and nearby countries (default to en)
    const config = COUNTRY_CONFIG[activeCountry];
    const country = config?.country || "GB";
    const lang = COUNTRY_CONFIG[homeCountry]?.lang ?? "en";

    try {
      const raw = await fetchNews(lang, country);
      const normalized = normaliseArticles(raw, t);
      
      const politics = normalized.filter(a => a.category === "Politics");
      const economics = normalized.filter(a => a.category === "Economics");
      const sports = normalized.filter(a => a.category === "Sports");
      const weather = normalized.filter(a => a.category === "Weather");
      
      const selected: NewsArticle[] = [];
      
      // Fill specific categories based on requested distribution
      selected.push(...politics.slice(0, 3));
      selected.push(...economics.slice(0, 2));
      selected.push(...sports.slice(0, 2));
      selected.push(...weather.slice(0, 1));
      
      // If we don't have enough to make 8, fill the rest with other available articles
      if (selected.length < 8) {
        const selectedLinks = new Set(selected.map(a => a.link));
        const remaining = normalized.filter(a => !selectedLinks.has(a.link));
        selected.push(...remaining.slice(0, 8 - selected.length));
      }
      
      setArticles(selected);
      setStatus(selected.length > 0 ? t.writingScript : t.noNewsFound);
    } catch {
      setStatus(t.errorTitle);
      setError(t.errorDesc);
    } finally {
      setLoading(false);
    }
  }, [activeCountry]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (isOpen) {
      timer = setTimeout(() => {
        loadNews();
      }, 0);
    } else {
      stop();
      setTimeout(() => {
        setIsPlaying(false);
        setCurrentIndex(0);
      }, 0);
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [isOpen, loadNews, stop]);

  //  Speech Logic 
  const startSpeech = useCallback((index: number) => {
    if (articles.length === 0) return;

    const article = articles[index];
    const lang = COUNTRY_CONFIG[homeCountry]?.lang ?? "en";

    const fullText = `${article.title}. ${article.excerpt || ""}`;
    
    setProgress(0); // Reset progress for new article

    speak(fullText, {
      lang: VOICE_LANG_MAP[lang] || "en-US",
      onEnd: () => {
        setIsSpeaking(false);
        setProgress(100);
        setTimeout(() => {
          if (index < articles.length - 1) {
            const next = index + 1;
            setCurrentIndex(next);
          } else {
            setIsPlaying(false);
            setStatus(t.broadcastFinished);
          }
        }, 300); // Small delay to show 100%
      },
      onStart: () => {
        setIsSpeaking(true);
        setIsPlaying(true);
        setStatus(t.broadcasting);
      },
      onBoundary: (event) => {
        const prog = (event.charIndex / fullText.length) * 100;
        setProgress(prog);
      }
    });
  }, [articles, activeCountry, speak, homeCountry]);

  useEffect(() => {
    if (isPlaying && isOpen && articles.length > 0) {
      startSpeech(currentIndex);
    }
  }, [currentIndex, isPlaying, isOpen, articles.length, startSpeech]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isSpeaking && isOpen && articles[currentIndex]) {
      const article = articles[currentIndex];
      const fullLength = article.title.length + (article.excerpt?.length || 0);
      const estimatedDuration = Math.round(fullLength / 17); // Slightly faster to match voice better (was 15)
      
      interval = setInterval(() => {
        setProgress(prev => {
          const step = 100 / (estimatedDuration * 10);
          const next = prev + step;
          return next >= 99 ? 99 : next; // Cap at 99% until onEnd sets it to 100%
        });
      }, 100);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isSpeaking, isOpen, currentIndex, articles]);



  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleTogglePlay = () => {
    if (isPlaying) {
      stop();
      setIsPlaying(false);
      setIsSpeaking(false);
      setStatus(t.paused);
    } else {
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const activeItem = document.getElementById(`news-item-${currentIndex}`);
    if (activeItem) {
      activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < articles.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prev = currentIndex - 1;
      setCurrentIndex(prev);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#051a0f]/70 backdrop-blur-sm animate-in fade-in duration-300 p-3.5">
      <div className="relative w-full max-w-[700px] bg-main-900 border border-text rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="px-6 py-4 flex items-start justify-between">
          <div className="flex gap-2.5 items-center">
            <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-main-400 to-main-600 flex items-center justify-center">
              <RadioIcon />
            </div>
            <div>
              <div className="flex items-center gap-4">
                <h2 className="text-xl leading-6 font-bold text-white">{t.newsBulletin}</h2>
                <span className="flex items-center gap-1.5 bg-main-600/30 text-white text-[10px] font-bold leading-5 px-2 py-0.5 rounded-full">
                  <span className="w-2.5 h-2.5 bg-main-400 border-2 border-main-700 rounded-full animate-pulse" /> {t.onAir}
                </span>
              </div>
              <p className="text-xs leading-4 text-main-50 mt-1.5">
                {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} · {articles.length} {t.stories} · News {activeCountry}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-main-700/30 rounded-full transition-colors text-main-600"><XIcon /></button>
        </div>
        <div className="p-6">
          {/* Visualizer Area */}
          <div className="flex-1 flex flex-col items-center justify-center pb-6">
            <div className="relative">
              <div className={`absolute -inset-3 rounded-full bg-main-700/25 ${isPlaying ? 'animate-ping' : ''} duration-5000`} />
              <div className={`absolute -inset-6 rounded-full bg-main-700/20 ${isPlaying ? 'animate-ping' : ''} duration-6000 delay-500`} />
              <div className={`absolute -inset-9 rounded-full bg-main-700/10 ${isPlaying ? 'animate-ping' : ''} duration-7000 delay-1000`} />
              <div className="relative w-20 md:w-24 h-20 md:h-24 rounded-full bg-linear-to-br from-main-400 to-main-600 flex items-center justify-center shadow-2xl shadow-main-400/40">
                <div className={`transition-transform duration-500 ${isPlaying ? 'scale-90' : 'scale-90'}`}>
                  {isPlaying ? <VisualizerIcon /> : <span className={`${status === t.writingScript ? "animate-pulse" : ""}`}><RadioIcon /></span>}
                </div>
              </div>
            </div>
            <p className="mt-8 text-xs leading-5 font-medium text-main-50 animate-pulse">{status}</p>
          </div>

          {/* News List */}
          <div className="space-y-2.5 overflow-y-auto max-h-75 scrollbar-hide">
            {loading ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-16 bg-main-700/20 rounded-2xl animate-pulse" />) : error ? (
              <div className="text-center py-10">
                <p className="text-danger text-sm">{error}</p>
              </div>
            ) : articles.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-text text-sm">{t.noNewsFound}</p>
              </div>
            ) : (
              articles.map((article, index) => {
                const fullLength = article.title.length + (article.excerpt?.length || 0);
                const estimatedDuration = Math.round(fullLength / 12); // Slightly faster rate for estimation
                const isRTL = COUNTRY_CONFIG[homeCountry]?.dir === "rtl";
                return (
                  <div
                    key={article.link}
                    id={`news-item-${index}`}
                    dir={isRTL ? "rtl" : "ltr"}
                    className={`group relative px-4 py-3.5 rounded-xl transition-all duration-300 border ${index === currentIndex ? ' border-main-600 shadow-lg shadow-main-800' : 'bg-transparent border-[#F1EFF5]/20 hover:border-main-600'}`}
                  >
                    <div className="flex gap-3">
                      <div className={`w-8 h-8 min-w-8 shrink-0 rounded-full flex items-center justify-center text-sm leading-5 text-white font-bold ${index === currentIndex ? 'bg-linear-to-br from-main-400 to-main-600' : 'bg-main-700/30'}`}>{String(index + 1).padStart(2, '0')}</div>
                      <div className="flex-1 space-y-2.5 min-w-0">
                        <div className="space-y-1">
                          <span className="text-xs block leading-4 text-text">{estimatedDuration}s</span>
                          <h3 className={`text-sm leading-5 font-semibold text-white`}>{article.title}</h3>
                        </div>
                        
                        {index === currentIndex && (
                      <div className="h-1.5 bg-main-700/30 rounded-2xl w-full overflow-hidden">
                        <div
                          className="h-full bg-linear-to-br from-main-400 to-main-600 transition-all duration-100 ease-linear"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                      </div>
                    </div>
                    
                  </div>
                );
              })
            )}
          </div>
        </div>
        {/* Controls */}
        <div className="px-6 py-5 bg-main-900 border-t border-main-700 flex items-center justify-center gap-5">
          <button onClick={handlePrev} disabled={currentIndex === 0} className="text-white hover:text-white transition-colors disabled:opacity-30"><SkipBackIcon size={24} /></button>
          <button onClick={handleTogglePlay} className="w-14 h-14 rounded-full bg-linear-to-br from-main-400 to-main-600  flex items-center justify-center">
            {isPlaying ? <PauseIcon size={28} /> : <PlayIcon size={28} />}
          </button>
          <button onClick={handleNext} disabled={currentIndex === articles.length - 1} className="text-white hover:text-white transition-colors disabled:opacity-30"><SkipForwardIcon size={24} /></button>
        </div>
      </div>
    </div>
  );
}
