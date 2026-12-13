import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useSavedArtworks } from "../../hooks/useSavedArtworks";

export default function SavedScreen() {
  const router = useRouter();

  const {
    artworks,
    loading,
    error,
    success,
    refresh,
    remove,
  } = useSavedArtworks();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Saved Artworks</Text>

      <Text style={styles.text}>
        {artworks.length} saved artworks
      </Text>

      <Text style={styles.text}>Available offline</Text>

      {loading && (
        <ActivityIndicator size="large" color="#000" />
      )}

      {!!error && (
        <View>
          <Text style={styles.text}>{error}</Text>
          <Pressable style={styles.button} onPress={refresh}>
            <Text>Try again</Text>
          </Pressable>
        </View>
      )}

      {!!success && (
        <Text
          style={styles.text}
          accessibilityLiveRegion="polite"
        >
          {success}
        </Text>
      )}

      {!loading && !error && artworks.length === 0 && (
        <Text style={styles.text}>
          No saved artworks yet. Search for artworks
          and save your favourites.
        </Text>
      )}

      <FlatList
        data={artworks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Pressable
              style={styles.row}
              accessibilityRole="button"
              accessibilityLabel={"View " + item.title}
              onPress={() =>
                router.push({
                  pathname: "/detail",
                  params: { id: String(item.id) },
                })
              }
            >
              {item.localImage ? (
                <Image
                  source={{ uri: item.localImage }}
                  style={styles.image}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.image}>
                  <Text>No image</Text>
                </View>
              )}

              <View style={styles.content}>
                <Text style={styles.artworkTitle}>
                  {item.title}
                </Text>

                <Text style={styles.artist}>
                  {item.creator ?? "Artist unknown"}
                </Text>

                <Text style={styles.details}>
                  View more details ›
                </Text>
              </View>
            </Pressable>

            <Pressable
              style={styles.button}
              accessibilityRole="button"
              accessibilityLabel={"Remove " + item.title}
              onPress={() =>
                Alert.alert(
                  "Remove artwork?",
                  "Remove this artwork from your favourites?",
                  [
                    {
                      text: "Cancel",
                      style: "cancel",
                    },
                    {
                      text: "Remove",
                      style: "destructive",
                      onPress: () => remove(item.id),
                    },
                  ]
                )
              }
            >
              <Text style={styles.buttonText}>Remove</Text>
            </Pressable>
          </View>
        )}
      />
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
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  image: {
    width: 90,
    height: 100,
    backgroundColor: "#EEEEEE",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  artworkTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },
  artist: {
    fontSize: 15,
    color: "#444444",
    marginTop: 4,
  },
  details: {
    fontSize: 14,
    color: "#333333",
    textAlign: "right",
    marginTop: 12,
  },
  button: {
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 8,
    padding: 12,
    minHeight: 48,
    marginTop: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 16,
    color: "#000000",
    fontWeight: "bold",
  },
});
