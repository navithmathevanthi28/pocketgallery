import { useSettings } from "../hooks/useSettings";
import {
  StyleSheet,
  TextInput,
  View,
  Pressable,
  Text,
  useWindowDimensions,
} from "react-native";

type SearchbarProps = {
  keyword: string;
  setKeyword: (value: string) => void;
  onSearch: () => void;
};

export default function Searchbar({
  keyword,
  setKeyword,
  onSearch,
}: SearchbarProps) {
  const { theme } = useSettings();
  const { fontScale } = useWindowDimensions();
  const largeText = fontScale > 1.5;

  return (
    <View style={[
      styles.container,
      largeText && {
        flexDirection: "column",
        alignItems: "stretch",
      },
    ]}>
      <TextInput
        style={[
          styles.input,
          {
            color: theme.text,
            borderColor: theme.border,
            backgroundColor: theme.background,
          },
          largeText && {
            flex: 0,
            width: "100%",
          },
        ]}
        placeholderTextColor={theme.secondary}
        accessibilityLabel="Search artworks"
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Search artworks..."
        onSubmitEditing={onSearch}
        returnKeyType="search"
      />

      <Pressable
        style={[
          styles.button,
          { backgroundColor: theme.button },
        ]}
        onPress={onSearch}
        accessibilityRole="button"
      >
        <Text style={[
          styles.buttonText,
          { color: theme.buttonText },
        ]}>
          Search
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    minHeight: 48,
    padding: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
