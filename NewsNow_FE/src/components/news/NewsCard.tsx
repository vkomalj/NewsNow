import { useState, } from "react";
import CategoryBadge from "./CategoryBadge";

import type { NewsArticle } from "../../types/news.types";
import { COUNTRY_CONFIG } from "../../utils/constants";

export default function NewsCard({ article, homeCountry = "United Kingdom" }: { article: NewsArticle, homeCountry?: string }) {
  const { lang } = COUNTRY_CONFIG[homeCountry] || { lang: "en" };

  const [expanded, setExpanded] = useState(false);
  const [localCategory] = useState(article.category);

  const collapse = () => { setExpanded(false); };



  return (
    <div className={`bg-main-100 rounded-2xl border border-border shadow-[0px_2px_15px_0px_rgba(16,185,129,0.1)] ${expanded ? "border-main-400" : "border-border hover:border-main-400"}`}>
      {/* Card row */}
      <div
        className="flex flex-col md:flex-row gap-3.5 p-5 cursor-pointer group"
        onClick={() => { if (expanded) collapse(); else setExpanded(true); }}
      >
        <img src={article.image} alt="" className="w-full min-w-0 md:w-[150px] md:min-w-[150px] h-[150px] sm:h-50 md:h-[105px] shadow-[0px_0px_6px_0px_rgba(0,0,0,0.3)] object-cover rounded-xl border-2 border-main-400 group-hover:opacity-90 transition-opacity" />
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex flex-col md:flex-row gap-2 justify-between items-start md:items-center">
            <div className="flex items-center gap-3 ">
              <CategoryBadge cat={localCategory} lang={lang} />
              <span className="text-sm leading-5 text-white font-semibold truncate">{article.source}</span>
            </div>
            <span className="text-xs leading-5 text-main-400 whitespace-nowrap">{article.timeAgo} &nbsp; | &nbsp; {article.clockTime}</span>
          </div>
          <div className="space-y-1">
            <h3 className={`text-base font-bold leading-6 mb-1 text-title ${!expanded && "md:not-[]:line-clamp-2"}`}>
              {article.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Expanded article content */}
      {expanded && (
        <div className="p-5 border-t border-border space-y-4">
          <p className="text-base text-text leading-7">
            {article.excerpt}
          </p>
        </div>
      )}
    </div>
  );
}
