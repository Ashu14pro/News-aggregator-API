const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  getNewsForUser,
  searchNewsForUser,
  markAsRead,
  markAsFavorite,
  getReadArticles,
  getFavoriteArticles,
} = require("../controllers/newsController");

const router = express.Router();

router.get("/news", authMiddleware, getNewsForUser);
router.get("/news/search/:keyword", authMiddleware, searchNewsForUser);

router.post("/news/:id/read", authMiddleware, markAsRead);
router.post("/news/:id/favorite", authMiddleware, markAsFavorite);

router.get("/news/read", authMiddleware, getReadArticles);
router.get("/news/favorites", authMiddleware, getFavoriteArticles);

module.exports = router;
