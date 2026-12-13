import { useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Searchbar from "../../components/Searchbar";
import { useArtworks } from "../../hooks/useArtworks";

export default function Index() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");

  const {
    artworks,
    loading,
    error,
    total,
    search,
    loadMore,
    hasSearched,
  } = useArtworks();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Pocket Gallery</Text>

      <Searchbar
        keyword={keyword}
        setKeyword={setKeyword}
        onSearch={() => {
          Keyboard.dismiss();
          search(keyword);
        }}
      />

      {error && (
        <Text style={styles.error}>{error}</Text>
      )}

      {hasSearched && (
        <Text style={styles.resultCount}>
          {artworks.length} of {total} artworks found
        </Text>
      )}

      {!loading && !error && !hasSearched && (
        <Text style={styles.message}>
          Search for an artwork to get started.
        </Text>
      )}

      {!loading &&
        !error &&
        hasSearched &&
        artworks.length === 0 && (
          <Text style={styles.message}>
            No artworks found. Try another keyword.
          </Text>
        )}

      <FlatList
        data={artworks}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable
      style={styles.card}
      accessibilityRole="button"
      onPress={() => router.push({
        pathname: "/detail",
        params: { id: String(item.id) },
      })}
    >
            {item.imageUrl ? (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.image}
                resizeMode="contain"
                accessible
                accessibilityLabel={item.title}
              />
            ) : (
              <View style={styles.image}>
                <Text>No image</Text>
              </View>
            )}

            <View style={styles.cardContent}>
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
        )}
        ListFooterComponent={
          <View>
            {loading && (
              <ActivityIndicator
                size="large"
                color="#000"
                style={styles.loading}
              />
            )}

            {!loading &&
              artworks.length > 0 &&
              artworks.length < total && (
                <Pressable
                  style={styles.loadButton}
                  onPress={loadMore}
                  accessibilityRole="button"
                >
                  <Text style={styles.buttonText}>
                    Load more artworks
                  </Text>
                </Pressable>
              )}
          </View>
        }
      />

      <Text style={styles.source}>
        Cleveland Museum of Art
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
  resultCount: {
    fontSize: 16,
    color: "#000000",
    marginVertical: 16,
  },
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    backgroundColor: "#FFFFFF",
  },
  image: {
    width: 90,
    height: 100,
    backgroundColor: "#EEEEEE",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cardContent: {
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
  loadButton: {
    backgroundColor: "#000000",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  loading: {
    marginVertical: 20,
  },
  error: {
    color: "#B00020",
    fontSize: 16,
    marginVertical: 12,
  },
  message: {
    fontSize: 16,
    color: "#444444",
    marginVertical: 20,
  },
  source: {
    fontSize: 13,
    textAlign: "center",
    color: "#444444",
    marginTop: 12,
    marginBottom: 8,
  },
});
