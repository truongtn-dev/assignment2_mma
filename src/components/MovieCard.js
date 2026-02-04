// Nguyen Thanh Truong - CE180140 - SE1816
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const MovieCard = ({ movie, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{movie.title}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.rating}>{movie.rating}</Text>
          </View>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.detailText}>
            <Text style={styles.label}>Genre:</Text> {movie.genre}
          </Text>
          <Text style={styles.detailText}>
            <Text style={styles.label}>Year:</Text> {movie.release_year}
          </Text>
          <Text style={styles.detailText}>
            <Text style={styles.label}>ID:</Text> {movie.id}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginVertical: 6,
    marginHorizontal: 15,
    borderRadius: 10,
    padding: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: "#eee",
  },
  content: {
    flexDirection: "column",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
    marginRight: 10,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    color: "#f1c40f",
    fontSize: 16,
    marginRight: 4,
  },
  rating: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#f1c40f",
  },
  detailsContainer: {
    marginTop: 0,
  },
  detailText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },
  label: {
    color: "#777",
    width: 60,
  },
});

export default MovieCard;
