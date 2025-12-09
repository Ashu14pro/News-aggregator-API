const { validatePreferences } = require("../utils/validators");

// GET /preferences
function getPreferences(req, res, next) {
  try {
    res.json({ preferences: req.user.preferences });
  } catch (err) {
    next(err);
  }
}

// PUT /preferences
function updatePreferences(req, res, next) {
  try {
    const prefs = req.body;

    if (!validatePreferences(prefs)) {
      return res.status(400).json({ error: "Invalid preferences format" });
    }

    req.user.preferences = {
      ...req.user.preferences,
      ...prefs,
    };

    res.json({
      message: "Preferences updated",
      preferences: req.user.preferences,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPreferences,
  updatePreferences,
};
