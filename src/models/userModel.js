// Simple in-memory user store

let users = []; // { id, email, passwordHash, preferences, readArticles, favoriteArticles }

const generateId = () =>
  Date.now().toString() + Math.random().toString(36).slice(2);

function createUser({ email, passwordHash }) {
  const newUser = {
    id: generateId(),
    email,
    passwordHash,
    preferences: {
      categories: ["general"],
      language: "en",
    },
    readArticles: [],
    favoriteArticles: [],
  };

  users.push(newUser);
  return newUser;
}

function findUserByEmail(email) {
  return users.find((u) => u.email === email);
}

function findUserById(id) {
  return users.find((u) => u.id === id);
}

function getAllUsers() {
  return users;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getAllUsers,
};
