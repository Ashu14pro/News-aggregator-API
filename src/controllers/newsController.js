const { getNews, searchNews } = require("../services/newsService");

// GET /news
async function getNewsForUser(req, res, next) {
  try {
    const result = await getNews(req.user.preferences);
    res.json(result); // { source, articles }
  } catch (err) {
    next(err);
  }
}

// GET /news/search/:keyword
async function searchNewsForUser(req, res, next) {
  try {
    const { keyword } = req.params;
    if (!keyword) {
      return res.status(400).json({ error: "Keyword is required" });
    }

    const articles = await searchNews(req.user.preferences, keyword);
    res.json({ articles });
  } catch (err) {
    next(err);
  }
}

// POST /news/:id/read
function markAsRead(req, res, next) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Article id is required" });
    }

    if (!req.user.readArticles.includes(id)) {
      req.user.readArticles.push(id);
    }

    res.json({
      message: "Marked as read",
      readArticles: req.user.readArticles,
    });
  } catch (err) {
    next(err);
  }
}

// POST /news/:id/favorite
function markAsFavorite(req, res, next) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Article id is required" });
    }

    if (!req.user.favoriteArticles.includes(id)) {
      req.user.favoriteArticles.push(id);
    }

    res.json({
      message: "Marked as favorite",
      favoriteArticles: req.user.favoriteArticles,
    });
  } catch (err) {
    next(err);
  }
}

// GET /news/read
function getReadArticles(req, res, next) {
  try {
    res.json({ readArticles: req.user.readArticles });
  } catch (err) {
    next(err);
  }
}

// GET /news/favorites
function getFavoriteArticles(req, res, next) {
  try {
    res.json({ favoriteArticles: req.user.favoriteArticles });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getNewsForUser,
  searchNewsForUser,
  markAsRead,
  markAsFavorite,
  getReadArticles,
  getFavoriteArticles,
};
