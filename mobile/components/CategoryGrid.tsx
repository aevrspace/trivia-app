import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Link, useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

const categories = [
  "Science",
  "History",
  "Geography",
  "Entertainment",
  "Sports",
  "Art",
  "Technology",
  "Nature",
];

const { width } = Dimensions.get("window");
const COLUMN_GAP = 16;
const ITEM_WIDTH = (width - 32 - COLUMN_GAP) / 2;

export default function CategoryGrid() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a Category</Text>
      <View style={styles.grid}>
        {categories.map((category, index) => (
          <Animated.View
            key={category}
            entering={FadeInDown.delay(index * 50).springify()}
          >
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/trivia/${category}`)}
              activeOpacity={0.7}
            >
              <Text style={styles.cardText}>{category}</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    width: "100%",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 32,
    color: "#27272a", // zinc-800
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: COLUMN_GAP,
    justifyContent: "center",
  },
  card: {
    width: ITEM_WIDTH,
    aspectRatio: 1,
    backgroundColor: "white",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e4e4e7", // zinc-200
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#3f3f46", // zinc-700
  },
});
