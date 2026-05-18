export const fetchNews = async (lang?: string, country?: string) => {
  const baseUrl = import.meta.env.VITE_API_URL || '';
  const url = lang && country
    ? `${baseUrl}/api/news?lang=${lang}&country=${country}&t=${Date.now()}`
    : `${baseUrl}/api/news?t=${Date.now()}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch news: ${res.status}`);

  const json = await res.json();
  return Array.isArray(json) ? json : json.data ?? [];
};
