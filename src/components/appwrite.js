import { Client, ID, Query, TablesDB } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

const client = new Client()
  .setEndpoint("https://sgp.cloud.appwrite.io/v1")
  .setProject(PROJECT_ID);

export const tableDB = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
  try {
    if (!searchTerm?.trim() || !movie?.id) {
      return;
    }

    if (!PROJECT_ID || !DATABASE_ID || !TABLE_ID) {
      console.warn("Appwrite environment variables are missing.");
      return;
    }

    // Find an existing row for this search term
    const result = await tableDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.equal("searchTerm", searchTerm.trim())],
    });

    if (result.rows.length > 0) {
      // If row exists, increase count
      const existingRow = result.rows[0];

      await tableDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: existingRow.$id,
        data: {
          count: existingRow.count + 1,
        },
      });

      console.log("Search count updated successfully!");
    } else {
      // If row does not exist, create a new row
      await tableDB.createRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: ID.unique(),
        data: {
          searchTerm: searchTerm.trim(),
          count: 1,
          movie_id: movie.id,
          poster_url: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "",
        },
      });

      console.log("New search row created successfully!");
    }
  } catch (error) {
    console.error("Appwrite search tracking error:", error);
  }
};

export const getTrendingMovies = async () => {
  try {
    const result = await tableDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.limit(25), Query.orderDesc("count")],
    });

    const uniqueMovies = new Map();

    for (const row of result.rows) {
      const movieId = String(row.movie_id ?? row.$id);
      if (!uniqueMovies.has(movieId)) {
        uniqueMovies.set(movieId, row);
      }
    }

    return Array.from(uniqueMovies.values()).slice(0, 5);
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    return [];
  }
};

export default client;