# Backend - Blog Automation System

This folder contains the core logic for the Content Enhancement System. It includes the Database API, the Web Scraper.
## Core Files

*   **`server.js`**: The main API server. Connects to MongoDB and serves article data to the frontend.
*   **`scraper.js`**: A script that scrapes the 5 oldest articles from `beyondchats.com/blogs` and saves them to the database.
*   **`.env`**: Configuration file (API Keys, Database URI).


    

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Environment Variables**:
    Ensure you have a `.env` file in this folder with:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/beyondchats-blog
    GEMINI_API_KEY=your_google_gemini_key_here
    ```

## How to Run

You should run these commands from the `backend/` directory.

### 1. Start the Server (Required)
This must be running for the Frontend and other scripts to work.
```bash
node server.js
```
*Runs on `http://localhost:3000`.*

### 2. Scrape Articles
Run this once to populate your database with initial content.
```bash
node scraper.js
```


## API Endpoints

*   `GET /api/articles`: Fetch all articles.
*   `GET /api/articles/:id`: Fetch a single article.
*   `PUT /api/articles/:id`: Update an article (used by scripts).
