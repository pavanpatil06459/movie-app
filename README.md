# 🎬 MovieMint

Search movies and see what's trending, built with React, Appwrite and the TMDB API.

**Live demo:** https://movie-mint.vercel.app

## ✨ Features

- 🔍 Movie search powered by TMDB
- ⏱️ Debounced input to avoid an API call on every keystroke
- 📈 Search counts stored in Appwrite
- 🔥 Trending movies based on the most searched terms
- 📱 Responsive layout

## 🛠️ Tech Stack

- **Frontend:** React, Vite, JavaScript
- **Database:** Appwrite (TablesDB)
- **Movie data:** TMDB API
- **Hosting:** Vercel

## 🚀 Getting Started

```bash
git clone https://github.com/pavanpatil06459/movie-app.git
cd movie-app
npm install
```

Create a `.env` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_key
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_table_id
```

Start the app:

```bash
npm run dev
```

## 🗄️ Appwrite Setup

Create a table with these columns:

| Column | Type |
| --- | --- |
| `searchTerm` | Text |
| `count` | Integer |
| `movie_id` | Integer |
| `poster_url` | URL or Text |

Give the role **Any** the Create, Read and Update permissions, and add your domain as a Web platform. These open permissions suit a learning project only.

The endpoint is set in `appwrite.js`. Change it if your project is in another region.

## 📚 What I Learned

- Debouncing user input in React
- Reading and writing data with Appwrite
- Managing environment variables
- Deploying a Vite app on Vercel

## 🙏 Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

## 👤 Author

**Pavan Patil** · [GitHub](https://github.com/pavanpatil06459)
