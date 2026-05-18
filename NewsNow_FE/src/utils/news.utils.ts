import type { ApiNewsItem, NewsArticle } from "../types/news.types";
import { CATEGORY_IMAGES } from "./constants";
import { TRANSLATIONS } from "./translations";

export function formatTime(pubDate: string, t: typeof TRANSLATIONS.en) {
  const date = new Date(pubDate);
  if (isNaN(date.getTime())) return { timeAgo: "Recently", clockTime: "" };

  const diffMs = Date.now() - date.getTime();
  const diffH = Math.floor(diffMs / 3_600_000);
  const diffM = Math.floor(diffMs / 60_000);

  let timeAgo = t.justNow;
  if (diffH > 0) {
    timeAgo = t.hoursAgo.replace("{num}", String(diffH));
  } else if (diffM > 0) {
    timeAgo = t.minutesAgo.replace("{num}", String(diffM));
  }

  return {
    timeAgo,
    clockTime: date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }),
  };
}

export function normaliseArticles(items: ApiNewsItem[], t: typeof TRANSLATIONS.en): NewsArticle[] {
  return items.map((item, i) => {
    // const excerpt = item.contentSnippet || "";
    const category = item.category || "General";
    const { timeAgo, clockTime } = formatTime(item.pubDate, t);
    const titleString = item.title || "Untitled";

    const normalizedCategory = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
    const categoryImages = CATEGORY_IMAGES[normalizedCategory] || CATEGORY_IMAGES["General"];
    // Generate a simple deterministic hash from the title to pick a consistent image
    const hash = titleString.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const imageIndex = hash % categoryImages.length;
    const stableImage = categoryImages[imageIndex];

    return {
      id: i,
      title: titleString,
      link: item.link,
      source: (typeof item.source === "string" ? item.source : item.source?.title || item.source?.name) || "News",
      excerpt: item.contentSnippet || "",
      timeAgo,
      clockTime,
      category,
      image: stableImage,
    };
  });
}
