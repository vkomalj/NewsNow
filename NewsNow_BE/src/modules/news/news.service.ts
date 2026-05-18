import Parser from "rss-parser";
import { AppError } from "../../utils/AppError";
import { config } from "../../config/env.config";

const parser = new Parser({
  customFields: {
    item: ["source"],
  },
});

const COUNTRY_TO_RSS_LANG: Record<string, string> = {
  GB: "en",
  IE: "en",
  NL: "nl",
  BE: "fr",
  FR: "fr",
  IL: "he",
  EG: "ar",
  JO: "ar",
  DE: "de",
  RU: "ru",
  ES: "es",
  PT: "pt",
  LB: "ar",
  SY: "ar",
  CY: "en",
};

export const getLatestNews = async (
  lang = "en",
  country = "US",
  offset = 0,
  limit = 6,
) => {
  try {
    const safeLang = (lang || "en").toLowerCase();
    const safeCountry = (country || "US").toUpperCase();
    const rssLang = COUNTRY_TO_RSS_LANG[safeCountry] || "en";

    let url = `${config.newsRssBaseUrl}?hl=${rssLang}-${safeCountry}&gl=${safeCountry}&ceid=${safeCountry}:${rssLang}`;
    console.log(`[NewsService] Fetching news from URL: ${url}`);

    const feed = await parser.parseURL(url);

    const items = feed.items;
    items.sort((a: any, b: any) => {
      const dateA = a.pubDate ? new Date(a.pubDate).getTime() : 0;
      const dateB = b.pubDate ? new Date(b.pubDate).getTime() : 0;
      return dateB - dateA;
    });

    const paginatedItems = items.slice(offset, offset + limit);

    const enrichedItems = paginatedItems.map((item: any) => {
      const sourceMatch = item.title
        ? item.title.match(/\s+[-|–—]\s+([^-|–—]+)$/)
        : null;
      const titleFallbackSource = sourceMatch ? sourceMatch[1] : "Unknown";

      const sourceName =
        typeof item.source === "object" ? item.source._ : item.source;
      const cleanTitle = item.title
        ? item.title.replace(/\s+[-|–—]\s+[^-|–—]+$/, "")
        : item.title;

      return {
        title: cleanTitle,
        link: item.link,
        pubDate: item.pubDate,
        source: sourceName || titleFallbackSource,
        category: classifyNews(cleanTitle || "", item.contentSnippet || ""),
        contentSnippet: item.contentSnippet,
      };
    });

    return enrichedItems;
  } catch (error) {
    throw new AppError("Could not fetch latest news from Google News", 502);
  }
};

const classifyNews = (title: string, snippet: string = "") => {
  const t = title.toLowerCase();
  const s = snippet.toLowerCase();

  const rules = [
    {
      type: "Military",
      keywords: [
        "military",
        "iran",
        "war",
        "ceasefire",
        "nato",
        "soldier",
        "navy",
        "army",
        "air force",
        "missile",
        "rocket",
        "strike",
        "attack",
        "conflict",
        "troop",
        "pentagon",
        "defense",
        "iaea",
        "uranium",
        "nuclear",
        "Gaza",
        "border",
        "raids",
        "killed",
        "מלחמה",
        "צבא",
        "טיל",
        "התקפה",
        "תקיפה",
        "הגנה",
        "עזה",
        "גבול",
        "קרב",
        "חייל",
        "פשיטה",
        "حرب",
        "جيش",
        "صاروخ",
        "هجوم",
        "ضربة",
        "دفاع",
        "غزة",
        "حدود",
        "قتلى",
        "غارات",
        "معركة",
      ],
    },
    {
      type: "Economics",
      keywords: [
        "stock",
        "market",
        "economy",
        "GDP",
        "trade",
        "inflation",
        "fed",
        "federal reserve",
        "finance",
        "invest",
        "crypto",
        "bitcoin",
        "marijuana",
        "cannabis",
        "bank",
        "interest rate",
        "business",
        "מניה",
        "שוק",
        "בנק",
        "פיננסים",
        "אינפלציה",
        "כלכלה",
        "أسهم",
        "سوق",
        "بنك",
        "تمويل",
        "تضخم",
        "اقتصاد",
      ],
    },
    {
      type: "Politics",
      keywords: [
        "trump",
        "biden",
        "congress",
        "senate",
        "election",
        "president",
        "government",
        "GOP",
        "democrat",
        "republican",
        "bill",
        "law",
        "vote",
        "policy",
        "minister",
        "parliament",
        "treaty",
        "diplomacy",
        "summit",
        "protest",
        "unrest",
        "corruption",
        "greens",
        "Netanyahu",
        "mayor",
        "בחירות",
        "ממשלה",
        "שר",
        "נשיא",
        "טראמפ",
        "ביידן",
        "נתניהו",
        "פוליטיקה",
        "انتخابات",
        "حكومة",
        "وزير",
        "رئيس",
        "ترامب",
        "بايدن",
        "نتنياهו",
        "سياسة",
      ],
    },
    {
      type: "Technology",
      keywords: [
        "ai",
        "tech",
        "apple",
        "google",
        "microsoft",
        "meta",
        "openai",
        "startup",
        "software",
        "cyber",
        "data",
        "robot",
        "silicon valley",
        "semiconductor",
        "chip",
        "quantum",
        "space",
        "elon musk",
        "tesla",
        "טכנולוגיה",
        "תוכנה",
        "בינה מלאכותית",
        "גוגל",
        "סטארט-אפ",
        "تقنية",
        "برمجيات",
        "الذكاء الاصطناعي",
        "جوجل",
        "شركة ناشئة",
      ],
    },
    {
      type: "Sports",
      keywords: [
        "sport",
        "nba",
        "nfl",
        "soccer",
        "football",
        "cricket",
        "tennis",
        "olympics",
        "game",
        "match",
        "team",
        "player",
        "championship",
        "tournament",
        "score",
        "league",
        "fifa",
        "premier league",
        "כדורגל",
        "משחק",
        "קבוצה",
        "ספורט",
        "كرة القدم",
        "مباراة",
        "لعبة",
        "فريق",
        "رياضة",
      ],
    },
    {
      type: "Health",
      keywords: [
        "health",
        "vaccine",
        "cancer",
        "drug",
        "hospital",
        "disease",
        "virus",
        "covid",
        "FDA",
        "medicine",
        "doctor",
        "outbreak",
        "pandemic",
        "variant",
        "who",
        "cdc",
        "medical",
        "רופא",
        "בית חולים",
        "רפואה",
        "וירוס",
        "בריאות",
        "طبيب",
        "مستشفى",
        "دواء",
        "فيروس",
        "صحة",
      ],
    },
    {
      type: "Weather",
      keywords: [
        "tornado",
        "hurricane",
        "storm",
        "flood",
        "earthquake",
        "weather",
        "forecast",
        "climate",
        "temperature",
        "heatwave",
        "wildfire",
        "tsunami",
        "blizzard",
        "rain",
        "snow",
        "סערה",
        "גשם",
        "גל חום",
        "שלג",
        "מזג אוויר",
        "عاصفة",
        "مطر",
        "موجة حر",
        "ثلج",
        "طقس",
      ],
    },
  ];

  // First check title (higher priority)
  for (const rule of rules) {
    if (
      rule.keywords.some((k) => {
        const regex = new RegExp(`\\b${k}\\b`, "i");
        return regex.test(t);
      })
    ) {
      return rule.type;
    }
  }

  // Then check snippet
  for (const rule of rules) {
    if (
      rule.keywords.some((k) => {
        const regex = new RegExp(`\\b${k}\\b`, "i");
        return regex.test(s);
      })
    ) {
      return rule.type;
    }
  }

  return "General";
};
