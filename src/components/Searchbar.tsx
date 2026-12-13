import { useSettings } from "../hooks/useSettings";

import { StyleSheet, TextInput, View, Pressable, Text } from "react-native";

type SearchbarProps = {
  keyword: string;
  setKeyword: (value: string) => void;
  onSearch: () => void;
};

const TextInputExample = ({
  keyword,
  setKeyword,
  onSearch,
}: SearchbarProps) => {
  const { theme } = useSettings();
  return (
    <View style={styles.container}>
      <TextInput
        style={[
        styles.input,
        {
          color: theme.text,
          borderColor: theme.border,
          backgroundColor: theme.background,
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

      <Pressable style={[styles.button, { backgroundColor: theme.button }]} onPress={onSearch}>
        <Text style={[styles.buttonText, { color: theme.buttonText }]}>Search</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 8,
  },
  input: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  button: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default TextInputExample;
