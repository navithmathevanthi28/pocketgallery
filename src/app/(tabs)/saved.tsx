import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SavedScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Saved Artworks</Text>

      <Text style={styles.message}>
        No saved artworks yet.
      </Text>

      <Text style={styles.message}>
        Search for artworks and save your favourites.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: "#444444",
    marginBottom: 12,
  },
});
