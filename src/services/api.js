const API_KEY = "6546f956";
const BASE_URL = "https://www.omdbapi.com/";

export const getPopularMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=avengers`);
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    return data.Search || [];
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
    );
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    return data.Search || [];
  } catch (error) {
    console.error(`Error searching movies for "${query}":`, error);
    return [];
  }
};
