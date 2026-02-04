// Nguyen Thanh Truong - CE180140 - SE1816
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { deleteMovie } from "../database/storage";

const MovieDetailScreen = ({ route, navigation }) => {
  const { movie } = route.params;

  const handleDelete = () => {
    Alert.alert(
      "Confirm Delete",
      `Are you sure you want to delete "${movie.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const success = await deleteMovie(movie.id);
            if (success) {
              navigation.goBack();
            } else {
              Alert.alert("Error", "Failed to delete movie");
            }
          },
        },
      ],
    );
  };

  const handleEdit = () => {
    navigation.navigate("EditMovie", { movie });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{movie.title}</Text>

        <Text style={styles.infoText}>
          <Text style={styles.label}>Genre: </Text>
          {movie.genre}
        </Text>
        <Text style={styles.infoText}>
          <Text style={styles.label}>Release Year: </Text>
          {movie.release_year}
        </Text>
        <View style={styles.ratingRow}>
          <Text style={styles.infoText}>
            <Text style={styles.label}>Rating: </Text>
          </Text>
          <Text style={styles.star}>★ {movie.rating}</Text>
        </View>
        <Text style={styles.infoText}>
          <Text style={styles.label}>ID: </Text>
          {movie.id}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={handleEdit}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    color: "#333",
    marginBottom: 8,
  },
  label: {
    color: "#777",
    fontWeight: "normal",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  star: {
    fontSize: 16,
    color: "#f1c40f",
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#276bf0",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default MovieDetailScreen;
