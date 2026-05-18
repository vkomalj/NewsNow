export interface ApiNewsItem {
title: string;
  link: string;
  pubDate: string;
  source?: { url?: string; title?: string; name?: string } | string;
  contentSnippet?: string;
  category?: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  link: string;
  source: string;
  excerpt: string;
  timeAgo: string;
  clockTime: string;
  category: string;
  image: string;
}