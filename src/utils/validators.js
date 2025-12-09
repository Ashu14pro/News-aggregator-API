function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePassword(password) {
  return typeof password === "string" && password.length >= 6;
}

function validatePreferences(prefs) {
  if (typeof prefs !== "object" || prefs === null) return false;

  const { categories, language } = prefs;

  if (categories && !Array.isArray(categories)) return false;
  if (categories && categories.some((c) => typeof c !== "string")) return false;

  if (language && typeof language !== "string") return false;

  return true;
}

module.exports = {
  validateEmail,
  validatePassword,
  validatePreferences,
};
