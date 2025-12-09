# News Aggregator API

A Node.js/Express-based backend that allows users to register, log in, set news preferences, and fetch personalized news from an external news provider. The system also includes JWT-based authentication, input validation, caching, and the ability to mark news articles as read or favorite.

---

## Features

This project implements all required functionality:

### 1. User Registration & Login
- `POST /register`: Register with email & password (password hashed using bcrypt).
- `POST /login`: Login and receive a JWT token.

### 2. JWT Authentication Middleware
- Protects routes by validating JWT tokens.
- Attaches authenticated user data to `req.user`.

### 3. User Preferences
- `GET /preferences`: Fetch logged-in user preferences.
- `PUT /preferences`: Update preferences (categories, language, etc.).

### 4. External News API Integration
- Uses an external API (e.g., NewsAPI) through axios.
- Fetches news based on user preferences: `GET /news`.

### 5. Input Validation & Error Handling
- Email & password validation on register/login.
- Validation for updating preferences.
- Centralized error handler returns uniform error responses.

### 6. Optional Extensions
- **Caching**: News responses are cached for a short duration to reduce API calls.
- **Read & Favorite System**:
  - `POST /news/:id/read`
  - `POST /news/:id/favorite`
  - `GET /news/read`
  - `GET /news/favorites`
- **Search**: Search articles by keyword: `GET /news/search/:keyword`.

---

## Tech Stack

- **Node.js**
- **Express.js**
- **bcrypt**
- **jsonwebtoken (JWT)**
- **axios**
- **dotenv**
- **cors**

---

## Project Structure

```text
.
├── server.js
├── .env
├── package.json
└── src
    ├── app.js
    ├── config
    │   └── config.js
    ├── controllers
    │   ├── authController.js
    │   ├── preferencesController.js
    │   └── newsController.js
    ├── middleware
    │   ├── authMiddleware.js
    │   └── errorHandler.js
    ├── models
    │   └── userModel.js
    ├── routes
    │   ├── authRoutes.js
    │   ├── preferencesRoutes.js
    │   └── newsRoutes.js
    ├── services
    │   └── newsService.js
    └── utils
        └── validators.js
Environment Variables
Create a .env file in the root directory (same level as server.js):

env
Copy code
PORT=3000
JWT_SECRET=supersecretkey123
NEWS_API_KEY=YOUR_NEWS_API_KEY_HERE
Installation & Setup
1. Install dependencies
bash
Copy code
npm install
2. Start the server
bash
Copy code
node server.js
Server runs at:

arduino
Copy code
http://localhost:3000
For auto-restart during development:

bash
Copy code
nodemon server.js
API Documentation
AUTHENTICATION ROUTES
POST /register
Registers a new user.

Body:

json
Copy code
{
  "email": "test@example.com",
  "password": "secret123"
}
POST /login
Logs in a user and returns a JWT token.

Body:

json
Copy code
{
  "email": "test@example.com",
  "password": "secret123"
}
USER PREFERENCES ROUTES (Protected)
Add header:

makefile
Copy code
Authorization: Bearer <token>
GET /preferences
Returns the user’s stored preferences.

PUT /preferences
Body:

json
Copy code
{
  "categories": ["technology", "sports"],
  "language": "en"
}
NEWS ROUTES (Protected)
GET /news
Fetch personalized news from API or cache.

GET /news/search/:keyword
Fetch news related to a specific keyword.

READ & FAVORITE ROUTES (Protected)
POST /news/:id/read
Mark a news article as read.

POST /news/:id/favorite
Mark a news article as favorite.

GET /news/read
Get list of read articles.

GET /news/favorites
Get list of favorite articles.

Testing
Use Postman or curl:

POST /register

POST /login → copy your token

Add header: Authorization: Bearer <token>

Test:

/preferences (GET/PUT)

/news

/news/search/:keyword

/news/:id/read

/news/:id/favorite

/news/read

/news/favorites

Future Enhancements
Replace in-memory storage with MongoDB or PostgreSQL.

Add pagination for news results.

Add refresh tokens for longer sessions.

Implement roles & permissions.

