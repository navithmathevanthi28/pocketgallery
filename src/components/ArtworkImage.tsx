import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useSettings } from "../hooks/useSettings";

type Props = {
  title: string;
  imageUrl: string | null;
  onOpen: () => void;
};

export default function ArtworkImage(props: Props) {
  const { ready, dataSaver, theme } = useSettings();

  if (!ready) {
    return <ActivityIndicator color={theme.text} />;
  }

  return (
    <ArtworkPreview
      key={`${props.imageUrl}-${dataSaver}`}
      {...props}
    />
  );
}

function ArtworkPreview({
  title,
  imageUrl,
  onOpen,
}: Props) {
  const { dataSaver, theme } = useSettings();

  const [requested, setRequested] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  const showImage =
    imageUrl && (!dataSaver || requested) && !failed;

  return (
    <Pressable
      style={[
        styles.container,
        { backgroundColor: theme.inactive },
      ]}
      accessibilityRole="button"
      accessibilityLabel={
        showImage
          ? "View " + title
          : "Load image of " + title
      }
      onPress={() => {
        if (!imageUrl || showImage) {
          onOpen();
        } else {
          setFailed(false);
          setRequested(true);
        }
      }}
    >
      {showImage ? (
        <View>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="contain"
            accessibilityLabel={title}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            onError={() => {
              setFailed(true);
              setLoading(false);
            }}
          />
          {loading && (
            <ActivityIndicator color={theme.text} />
          )}
        </View>
      ) : (
        <Text
          style={[styles.label, { color: theme.text }]}
        >
          {!imageUrl
            ? "No image"
            : failed
              ? "Retry image"
              : "Load image"}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 90,
    minHeight: 100,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: 90,
    height: 100,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    padding: 6,
  },
});
