import { ErrorState } from "../news/ErrorState";
import { ChevronDownIcon, RefreshIcon } from "../../icons";
import type { NewsArticle } from "../../types/news.types";
import SkeletonCard from "../news/SkeletonCard";
import NewsCard from "../news/NewsCard";
import { TRANSLATIONS } from "../../utils/translations";

interface NewsFeedProps {
  articles: NewsArticle[];
  visibleArticles: NewsArticle[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  activeCountry: string;
  homeCountry: string;
  t: typeof TRANSLATIONS.en;
  onRefresh: () => void;
  onShowMore: () => void;
  onRetry: () => void;
  hasMore: boolean;
}

const NewsFeed = ({
  articles,
  visibleArticles,
  loading,
  error,
  refreshing,
  homeCountry,
  t,
  onRefresh,
  onShowMore,
  onRetry,
  hasMore,
}: NewsFeedProps) => (
  <div className="flex-1 min-w-0">

    {/* Live header */}
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5 lg:gap-2">
        <span className="w-3 h-3 rounded-full bg-accent border-3 border-solid border-main-300 animate-pulse" />
        <span className="text-sm lg:text-base leading-5 lg:leading-6 font-bold tracking-[1px] lg:tracking-[2px] text-accent uppercase">
          {t.latestNews || "Latest News"}
        </span>
      </div>
      <button
        onClick={onRefresh}
        disabled={refreshing}
        className="flex items-center gap-2 cursor-pointer text-sm border text-text bg-main-800 border-border leading-6 font-bold px-4 py-1.5 rounded-2xl hover:text-main-200 hover:bg-main-700 focus:bg-main-700 focus:text-main-200 focus-within:border-main-400 focus-within:bg-main-700 focus-within:text-main-200 focus:border-main-400 hover:border-main-400 transition-colors disabled:opacity-50"
      >
        <RefreshIcon spinning={refreshing} /> {refreshing ? t.refreshing : t.refresh}
      </button>
    </div>

    {/* Feed */}
    <div className="space-y-4">
      {loading && (
        <div className="bg-main-800 rounded-2xl border border-border shadow-[0px_2px_15px_0px_rgba(16,185,129,0.1)]">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!loading && error && <ErrorState message={error} t={t} onRetry={onRetry} />}

      {!loading && !error && articles.length === 0 && (
        <div className="bg-main-800 rounded-2xl border border-border shadow-[0px_2px_15px_0px_rgba(16,185,129,0.1)] py-20 px-5 text-center text-base text-title">
          {t.noNewsFound}
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <>
          {visibleArticles.map((a, index) => (
            <div key={a.link}>
              {index === 4 && (
                <div className="border-t mt-7 mb-4 border-border flex items-center justify-center">
                  <p className="text-xs leading-5 text-title px-2.5 bg-main-900 -mt-2.5">{t.moreStories}</p>
                </div>
              )}
              <NewsCard article={a} homeCountry={homeCountry} />
            </div>
          ))}

          {hasMore && (
            <div className="text-center">
              <button
                onClick={onShowMore}
                disabled={refreshing}
                className="flex items-center shadow-[0px_2px_15px_0px_rgba(16,185,129,0.1)] gap-2 text-base leading-6 px-5 py-2.5 font-semibold rounded-xl text-text border bg-main-800 border-border hover:text-main-200 hover:bg-main-700 hover:border-main-400 focus:text-main-200 focus:bg-main-700 focus:border-main-400 focus-within:text-main-200 focus-within:bg-main-700 focus-within:border-main-400 focus-visible:bg-main-700 focus-visible:border-main-400 focus-visible:text-main-200 mx-auto disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {refreshing ? t.loadingMore || "Loading..." : t.showMore} {refreshing ? <RefreshIcon spinning={true} /> : <ChevronDownIcon />}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  </div>
);

export default NewsFeed;
