
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Searchbar from "../components/Searchbar";
import { useArtworks } from "../hooks/useArtworks";

export default function Index() {
  const [keyword, setKeyword] = useState("");
  const { artworks, loading, error, total, search } = useArtworks();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pocket Gallery</Text>

      <Searchbar
        keyword={keyword}
        setKeyword={setKeyword}
        onSearch={() => search(keyword)}
      />

      {loading && <ActivityIndicator size="large" />}

      {error && <Text>{error}</Text>}

      <Text>
        {artworks.length > 0
          ? `${artworks.length} of ${total} artworks found`
          : ""}
      </Text>

      <FlatList
        data={artworks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.artwork}>
            {item.imageUrl && (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.image}
                resizeMode="contain"
              />
            )}

            <Text style={styles.artworkTitle}>{item.title}</Text>
            <Text>{item.creator ?? "Artist unknown"}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  artwork: {
    marginVertical: 15,
  },
  image: {
    width: "100%",
    height: 220,
  },
  artworkTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
});
