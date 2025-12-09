module.exports = {
  jwtSecret: process.env.JWT_SECRET,
  newsApiKey: process.env.NEWS_API_KEY,
};
console.log("JWT_SECRET from env:", process.env.JWT_SECRET);
