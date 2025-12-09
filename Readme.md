# News Aggregator API

A Node.js/Express-based backend that allows users to register, log in, set news preferences, and fetch personalized news from an external API. The project also includes JWT-based authentication, input validation, caching of news results, and support for marking articles as read or favorite.

---

## Features

This project implements all the required steps:

1. **User Registration & Login**
   - `POST /register` – register with email and password (hashed using bcrypt).
   - `POST /login` – login and receive a signed JWT token.

2. **JWT Authentication**
   - Protected routes require `Authorization: Bearer <token>`.
   - Middleware verifies JWT and attaches the authenticated user to `req.user`.

3. **User Preferences**
   - `GET /preferences` – get logged-in user preferences.
   - `PUT /preferences` – update preferences (e.g., categories, language).

4. **External News API Integration**
   - Uses an external news API (e.g., NewsAPI) via `axios`.
   - `GET /news` – fetches news articles based on user preferences.

5. **Input Validation & Error Handling**
   - Validates email/password on registration and login.
   - Validates preference structure.
   - Centralized error handling middleware.

6. **Optional Extensions**
   - **Caching** – recent news responses are cached for a short time period.
   - **Mark as Read/Favorite**:
     - `POST /news/:id/read`
     - `POST /news/:id/favorite`
     - `GET /news/read`
     - `GET /news/favorites`
   - **Search**:
     - `GET /news/search/:keyword` – search news by keyword.

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Auth**: JWT (jsonwebtoken), bcrypt
- **HTTP Client**: axios
- **Environment Variables**: dotenv
- **Others**: cors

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
server.js – Entry point, starts the HTTP server.

src/app.js – Express app initialization and route mounting.

controllers/ – Request handling logic for auth, preferences, and news.

middleware/ – Shared middleware (auth, global error handler).

models/ – In-memory user model (can be replaced by a real DB later).

routes/ – Route definitions mapping URLs to controllers.

services/ – External API integration and caching logic.

utils/ – Reusable validation helpers.

Setup and Installation
1. Clone the repository
bash
Copy code
git clone <your-repo-url>
cd <your-project-folder>
2. Install dependencies
bash
Copy code
npm install
3. Environment variables
Create a .env file in the project root (same folder as server.js):

env
Copy code
PORT=3000
JWT_SECRET=supersecretkey123
NEWS_API_KEY=YOUR_NEWS_API_KEY_HERE
PORT – Port on which the server will run.

JWT_SECRET – Secret used to sign JWT tokens.

NEWS_API_KEY – API key for the external news provider (e.g., NewsAPI).

Running the Application
bash
Copy code
node server.js
Server will start at:

text
Copy code
http://localhost:3000
You should see something like:

text
Copy code
Server is running on port 3000
For development with auto-restart, you can use nodemon (if installed):

bash
Copy code
nodemon server.js
API Usage
All protected routes require an Authorization header:

http
Copy code
Authorization: Bearer <JWT_TOKEN>
1. Authentication
POST /register
Register a new user.

URL: /register

Method: POST

Body (JSON):

json
Copy code
{
  "email": "test@example.com",
  "password": "secret123"
}
Responses:

201 Created – user registered

400 – invalid input

409 – user already exists

POST /login
Login and receive a JWT token.

URL: /login

Method: POST

Body (JSON):

json
Copy code
{
  "email": "test@example.com",
  "password": "secret123"
}
Responses:

200 OK – returns { "token": "<JWT_TOKEN>" }

400 – invalid input

401 – invalid credentials

2. User Preferences (Protected)
GET /preferences
Get the logged-in user’s preferences.

URL: /preferences

Method: GET

Headers: Authorization: Bearer <token>

Response:

json
Copy code
{
  "preferences": {
    "categories": ["technology"],
    "language": "en"
  }
}
PUT /preferences
Update the logged-in user’s preferences.

URL: /preferences

Method: PUT

Headers: Authorization: Bearer <token>

Body (JSON) (example):

json
Copy code
{
  "categories": ["technology", "sports"],
  "language": "en"
}
Responses:

200 OK – preferences updated

400 – invalid preferences format

3. News (Protected)
GET /news
Fetch news based on user preferences. Uses caching to reduce external API calls.

URL: /news

Method: GET

Headers: Authorization: Bearer <token>

Response:

json
Copy code
{
  "source": "api",        // or "cache"
  "articles": [
    {
      "id": "1698950000_0",
      "title": "...",
      "description": "...",
      "url": "...",
      "publishedAt": "...",
      "source": { "name": "..." }
    }
  ]
}
GET /news/search/:keyword
Search news articles by keyword.

URL: /news/search/:keyword

Method: GET

Headers: Authorization: Bearer <token>

Example:

http
Copy code
GET /news/search/apple
4. Read & Favorite Management (Protected)
POST /news/:id/read
Mark a news article as read.

URL: /news/:id/read

Method: POST

Headers: Authorization: Bearer <token>

POST /news/:id/favorite
Mark a news article as favorite.

URL: /news/:id/favorite

Method: POST

Headers: Authorization: Bearer <token>

GET /news/read
Get all article IDs marked as read.

URL: /news/read

Method: GET

Headers: Authorization: Bearer <token>

GET /news/favorites
Get all article IDs marked as favorite.

URL: /news/favorites

Method: GET

Headers: Authorization: Bearer <token>

Testing
If tests are configured in package.json, you can run:

bash
Copy code
npm test
Otherwise, you can manually test using tools like Postman or curl by following the flows:

POST /register

POST /login → get token

Use token to call:

GET /preferences

PUT /preferences

GET /news

GET /news/search/:keyword

POST /news/:id/read

POST /news/:id/favorite

GET /news/read

GET /news/favorites

Future Improvements
Replace in-memory user store with a real database (MongoDB, PostgreSQL, etc.).

Add pagination for news results.

Implement role-based access control.

Add refresh tokens and token revocation.