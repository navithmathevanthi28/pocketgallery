import { getSetting } from "../../db/settingsStorage";
import ArtworkImage from "../../components/ArtworkImage";
import { useSettings } from "../../hooks/useSettings";
import { useState, useEffect, useRef } from "react";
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
  useWindowDimensions,
} from "react-native";

import Searchbar from "../../components/Searchbar";
import { useArtworks } from "../../hooks/useArtworks";

export default function Index() {
  const router = useRouter();
  const { theme, ready } = useSettings();
  const { fontScale } = useWindowDimensions();
  const largeText = fontScale > 1.5;
  const styles = createStyles(theme, largeText);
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

  const restored = useRef(false);

  useEffect(() => {
    if (!ready || restored.current) return;

    restored.current = true;

    getSetting("lastSearch", "")
      .then(previousSearch => {
        if (previousSearch) {
          setKeyword(previousSearch);
          search(previousSearch);
        }
      })
      .catch(() => {
        console.log("Could not restore previous search");
      });
  }, [ready, search]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={artworks}
        style={{ flex: 1 }}
        ListHeaderComponent={
          <View>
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

      {hasSearched && !error && !loading && (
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
          </View>
        }
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => {
          const openDetails = () => router.push({
            pathname: "/detail",
            params: { id: String(item.id) },
          });

          return (
            <View style={styles.card}>
              <ArtworkImage
                title={item.title}
                imageUrl={item.imageUrl}
                onOpen={openDetails}
              />

              <Pressable
                style={styles.cardContent}
                onPress={openDetails}
                accessibilityRole="button"
                accessibilityLabel={"View details of " + item.title}
              >
                <Text style={styles.artworkTitle}>
                  {item.title}
                </Text>

                <Text style={styles.artist}>
                  {item.creator ?? "Artist unknown"}
                </Text>

                <Text style={styles.details}>
                  View more details ›
                </Text>
              </Pressable>
            </View>
          );
        }}
        ListFooterComponent={
          <View>
            {loading && (
              <ActivityIndicator
                size="large"
                color={theme.text}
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
          <Text style={styles.source}>
        Cleveland Museum of Art
      </Text>
</View>
        }
      />

      
    </SafeAreaView>
  );
}

const createStyles = (theme: ReturnType<typeof useSettings>['theme'], largeText: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.text,
    marginBottom: 20,
  },
  resultCount: {
    fontSize: 16,
    color: theme.text,
    marginVertical: 16,
  },
  card: {
    flexDirection: largeText ? "column" : "row",
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    backgroundColor: theme.background,
  },
  image: {
    width: 90,
    height: 100,
    backgroundColor: theme.inactive,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
    minWidth: 0,
  },
  artworkTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.text,
  },
  artist: {
    fontSize: 15,
    color: theme.secondary,
    marginTop: 4,
  },
  details: {
    fontSize: 14,
    color: theme.secondary,
    textAlign: "right",
    marginTop: 12,
  },
  loadButton: {
    backgroundColor: theme.button,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: "bold",
  },
  loading: {
    marginVertical: 20,
  },
  error: {
    color: theme.text,
    fontSize: 16,
    marginVertical: 12,
  },
  message: {
    fontSize: 16,
    color: theme.secondary,
    marginVertical: 20,
  },
  source: {
    fontSize: 13,
    textAlign: "center",
    color: theme.secondary,
    marginTop: 12,
    marginBottom: 8,
  },
});
