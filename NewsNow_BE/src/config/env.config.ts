import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  db: {
    url: process.env.DATABASE_URL,
  },
  // ADD THIS LINE BELOW
  newsRssBaseUrl: process.env.NEWS_RSS_BASE_URL || '', 
  googleAds: {
    clientId: process.env.GOOGLE_ADS_CLIENT_ID,
    clientSecret: process.env.GOOGLE_ADS_CLIENT_SECRET,
    developerToken: process.env.GOOGLE_ADS_DEVELOPER_TOKEN,
    refreshToken: process.env.GOOGLE_ADS_REFRESH_TOKEN,
  },
};
