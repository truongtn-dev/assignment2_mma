// Nguyen Thanh Truong - CE180140 - SE1816
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { updateMovie } from "../database/storage";

const EditMovieScreen = ({ route, navigation }) => {
  const { movie } = route.params;

  const [title, setTitle] = useState(movie.title);
  const [genre, setGenre] = useState(movie.genre);
  const [releaseYear, setReleaseYear] = useState(String(movie.release_year));
  const [rating, setRating] = useState(String(movie.rating));

  const handleSave = async () => {
    if (!title || !genre || !releaseYear || !rating) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const yearNum = parseInt(releaseYear, 10);
    const ratingNum = parseFloat(rating);

    if (isNaN(yearNum)) {
      Alert.alert("Error", "Release year must be a valid number");
      return;
    }

    if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
      Alert.alert("Error", "Rating must be a number between 0 and 5");
      return;
    }

    const updatedMovie = {
      id: movie.id,
      title,
      genre,
      release_year: yearNum,
      rating: ratingNum,
    };

    const success = await updateMovie(updatedMovie);
    if (success) {
      Alert.alert("Success", "Movie updated successfully", [
        {
          text: "OK",
          onPress: () => {
            navigation.navigate("MovieDetail", { movie: updatedMovie });
          },
        },
      ]);
    } else {
      Alert.alert("Error", "Failed to update movie");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Movie Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter title"
      />

      <Text style={styles.label}>Genre</Text>
      <TextInput
        style={styles.input}
        value={genre}
        onChangeText={setGenre}
        placeholder="Enter genre"
      />

      <Text style={styles.label}>Release Year</Text>
      <TextInput
        style={styles.input}
        value={releaseYear}
        onChangeText={setReleaseYear}
        placeholder="Enter release year"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Rating (0-5)</Text>
      <TextInput
        style={styles.input}
        value={rating}
        onChangeText={setRating}
        placeholder="Enter rating"
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f5f5f5",
    flexGrow: 1,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "bold",
    color: "#555",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#276bf0",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default EditMovieScreen;
