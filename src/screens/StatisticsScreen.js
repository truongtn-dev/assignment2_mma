// Nguyen Thanh Truong - CE180140 - SE1816
import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getMovies } from "../database/storage";

const StatisticsScreen = () => {
  const [totalMovies, setTotalMovies] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [genreCounts, setGenreCounts] = useState({});

  useFocusEffect(
    useCallback(() => {
      const loadStats = async () => {
        const movies = await getMovies();
        setTotalMovies(movies.length);

        if (movies.length > 0) {
          const totalRating = movies.reduce(
            (sum, movie) => sum + movie.rating,
            0,
          );
          setAverageRating((totalRating / movies.length).toFixed(1));

          const counts = {};
          movies.forEach((movie) => {
            counts[movie.genre] = (counts[movie.genre] || 0) + 1;
          });
          setGenreCounts(counts);
        } else {
          setAverageRating(0);
          setGenreCounts({});
        }
      };
      loadStats();
    }, []),
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardHeader}>Collection Statistics</Text>
        <Text style={styles.statText}>
          Total Movies: <Text style={styles.boldText}>{totalMovies}</Text>
        </Text>
        <Text style={styles.statText}>
          Average Rating: <Text style={styles.boldText}>{averageRating}</Text>
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardHeader}>Count by Genre</Text>
        <View style={styles.listContainer}>
          {Object.keys(genreCounts).length === 0 ? (
            <Text style={styles.emptyText}>No data available</Text>
          ) : (
            Object.entries(genreCounts).map(([genre, count]) => (
              <View key={genre} style={styles.listItem}>
                <Text style={styles.genreText}>{genre}</Text>
                <Text style={styles.countText}>{count}</Text>
              </View>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#f5f5f5",
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  cardHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  statText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  boldText: {
    fontWeight: "bold",
    color: "#333",
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  genreText: {
    fontSize: 16,
    color: "#333",
  },
  countText: {
    fontSize: 16,
    color: "#666",
  },
  emptyText: {
    color: "#999",
    fontStyle: "italic",
  },
});

export default StatisticsScreen;
