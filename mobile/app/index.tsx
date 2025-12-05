import { View, StyleSheet, SafeAreaView, StatusBar } from "react-native";
import CategoryGrid from "../components/CategoryGrid";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <CategoryGrid />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa", // zinc-50
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
});
