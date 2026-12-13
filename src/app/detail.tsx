import { useSettings } from "../hooks/useSettings";
import { useState } from "react";
import { useSaveArtwork } from "../hooks/useSaveArtwork";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useArtworkDetail } from "../hooks/useArtworkDetail";

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { theme } = useSettings();
  const styles = createStyles(theme);
  const { save, saving, message } = useSaveArtwork();
  const [fullScreen, setFullScreen] = useState(false);

  const { artwork, loading, error, retry } =
    useArtworkDetail(id ?? "");

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        style={styles.back}
        accessibilityRole="button"
        onPress={() => router.back()}
      >
        <Text style={styles.text}>‹ Back</Text>
      </Pressable>

      {loading && (
        <View>
          <ActivityIndicator size="large" color={theme.text} />
          <Text style={styles.text}>Loading artwork...</Text>
        </View>
      )}

      {!!error && (
        <View>
          <Text style={styles.text}>{error}</Text>
          <Pressable style={styles.button} onPress={retry}>
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      )}

      {artwork && (
        <ScrollView>
          {artwork.imageUrl && (
            <>
              <Pressable
                onPress={() => setFullScreen(true)}
                accessibilityRole="button"
                accessibilityLabel={
                  "Open " + artwork.title + " full screen"
                }
              >
                <Image
                  source={{ uri: artwork.imageUrl }}
                  style={styles.image}
                  resizeMode="contain"
                  accessibilityLabel={artwork.title}
                />
              </Pressable>

              <Pressable
                style={styles.outlineButton}
                onPress={() => setFullScreen(true)}
                accessibilityRole="button"
              >
                <Text style={styles.text}>
                  Open full screen
                </Text>
              </Pressable>
            </>
          )}

          <Text style={styles.title}>
            {artwork.title}
          </Text>

          {artwork.creator && (
            <Text style={styles.text}>{artwork.creator}</Text>
          )}

          {artwork.date && (
            <Text style={styles.text}>{artwork.date}</Text>
          )}

          {artwork.medium && (
            <Text style={styles.text}>{artwork.medium}</Text>
          )}

          {artwork.location && (
            <Text style={styles.text}>{artwork.location}</Text>
          )}

          {artwork.description && (
            <>
              <Text style={styles.subtitle}>
                About the artwork
              </Text>
              <Text style={styles.text}>
                {artwork.description
  .replace(/<br\s*\/?>/gi, "\n")
  .replace(/<\/p>/gi, "\n\n")
  .replace(/<[^>]*>/g, "")
  .replace(/&amp;/g, "&")
  .replace(/&nbsp;/g, " ")
  .replace(/&quot;/g, '"')
  .trim()}
              </Text>
            </>
          )}

          <Pressable
            style={styles.button}
            onPress={() => save(artwork)}
            disabled={saving}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              {saving ? "Saving artwork..." : "Save artwork"}
            </Text>
          </Pressable>

          {!!message && (
            <Text
              style={styles.text}
              accessibilityLiveRegion="polite"
            >
              {message}
            </Text>
          )}

          <Text style={styles.source}>
            Cleveland Museum of Art
          </Text>

          <Modal
            visible={fullScreen}
            animationType="fade"
            onRequestClose={() => setFullScreen(false)}
          >
            <SafeAreaView style={styles.fullScreen}>
              <Pressable
                style={styles.closeButton}
                onPress={() => setFullScreen(false)}
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>
                  Close full screen
                </Text>
              </Pressable>

              {artwork.imageUrl && (
                <Image
                  source={{ uri: artwork.imageUrl }}
                  style={styles.fullImage}
                  resizeMode="contain"
                  accessible
                  accessibilityLabel={artwork.title}
                />
              )}
            </SafeAreaView>
          </Modal>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const createStyles = (theme: ReturnType<typeof useSettings>['theme']) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.background,
  },
  back: {
    minHeight: 48,
    justifyContent: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
  },
  image: {
    width: "100%",
    height: 280,
    backgroundColor: theme.inactive,
    borderRadius: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: theme.text,
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 24,
    marginBottom: 8,
    color: theme.text,
  },
  text: {
    fontSize: 16,
    color: theme.text,
    lineHeight: 24,
    marginBottom: 5,
  },
  button: {
    backgroundColor: theme.button,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 12,
  },
  buttonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: "bold",
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginTop: 10,
  },
  source: {
    textAlign: "center",
    color: theme.secondary,
    fontSize: 13,
    marginVertical: 20,
  },
  fullScreen: {
    flex: 1,
    backgroundColor: theme.button,
    padding: 12,
  },
  fullImage: {
    flex: 1,
    width: "100%",
  },
  closeButton: {
    padding: 15,
    alignItems: "center",
  },
});
