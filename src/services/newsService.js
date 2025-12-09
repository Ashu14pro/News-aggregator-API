const axios = require("axios");
const { newsApiKey } = require("../config/config");

let newsCache = {
  articles: null,
  timestamp: null,
};

const CACHE_TTL = 1000 * 60 * 5; // 5 minutes

async function fetchNewsFromAPI(preferences, keyword = "") {
  const { categories = ["general"], language = "en" } = preferences;
  const category = categories[0] || "general";

  const params = {
    apiKey: newsApiKey,
    language,
  };

  if (keyword) {
    params.q = keyword;
  } else {
    params.category = category;
  }

  const response = await axios.get("https://newsapi.org/v2/top-headlines", {
    params,
  });

  const articles = (response.data.articles || []).map((article, index) => ({
    id: `${Date.now()}_${index}`,
    ...article,
  }));

  return articles;
}

async function getNews(preferences) {
  const now = Date.now();

  if (
    newsCache.articles &&
    newsCache.timestamp &&
    now - newsCache.timestamp < CACHE_TTL
  ) {
    return { source: "cache", articles: newsCache.articles };
  }

  const articles = await fetchNewsFromAPI(preferences);
  newsCache.articles = articles;
  newsCache.timestamp = now;

  return { source: "api", articles };
}

async function searchNews(preferences, keyword) {
  const articles = await fetchNewsFromAPI(preferences, keyword);
  return articles;
}

module.exports = {
  getNews,
  searchNews,
};
