// Nguyen Thanh Truong - CE180140 - SE1816
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@movie_manager_data";

const initialData = [];

export const initMovieData = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);

    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue === null) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
      console.log("Using seed data");
    }
  } catch (e) {
    console.error("Error initializing data", e);
  }
};

export const getMovies = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Error fetching movies", e);
    return [];
  }
};

export const addMovie = async (movie) => {
  try {
    const movies = await getMovies();
    const maxId = movies.reduce(
      (max, item) => (item.id > max ? item.id : max),
      0,
    );
    const newMovie = { ...movie, id: maxId + 1 };
    const newMovies = [...movies, newMovie];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newMovies));
    return true;
  } catch (e) {
    console.error("Error adding movie", e);
    return false;
  }
};

export const updateMovie = async (updatedMovie) => {
  try {
    const movies = await getMovies();
    const newMovies = movies.map((movie) =>
      movie.id === updatedMovie.id ? updatedMovie : movie,
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newMovies));
    return true;
  } catch (e) {
    console.error("Error updating movie", e);
    return false;
  }
};

export const deleteMovie = async (id) => {
  try {
    const movies = await getMovies();
    const newMovies = movies.filter((movie) => movie.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newMovies));
    return true;
  } catch (e) {
    console.error("Error deleting movie", e);
    return false;
  }
};
