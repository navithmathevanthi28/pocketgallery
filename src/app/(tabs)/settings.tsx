import { SafeAreaView } from "react-native-safe-area-context";

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

import { useSettings } from "../../hooks/useSettings";

export default function SettingsScreen() {
  const {
    highContrast,
    dataSaver,
    changeContrast,
    changeDataSaver,
    theme,
    ready,
    message,
  } = useSettings();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <ScrollView>
        <Text style={[styles.title, { color: theme.text }]}>
          Settings
        </Text>

        <Text style={[styles.text, { color: theme.text }]}>
          Accessibility and data saving settings.
        </Text>

        {!ready && <ActivityIndicator color={theme.text} />}

        <View
          style={[styles.card, { borderColor: theme.border }]}
        >
          <View style={styles.row}>
            <Text
              style={[styles.heading, { color: theme.text }]}
            >
              High contrast mode
            </Text>

            <Switch
              value={highContrast}
              onValueChange={changeContrast}
              disabled={!ready}
              accessibilityLabel="High contrast mode"
            />
          </View>

          <Text style={[styles.text, { color: theme.text }]}>
            Improve visibility using stronger colours
            and readable text.
          </Text>
        </View>

        <View
          style={[styles.card, { borderColor: theme.border }]}
        >
          <View style={styles.row}>
            <Text
              style={[styles.heading, { color: theme.text }]}
            >
              Data saver mode
            </Text>

            <Switch
              value={dataSaver}
              onValueChange={changeDataSaver}
              disabled={!ready}
              accessibilityLabel="Data saver mode"
            />
          </View>

          <Text style={[styles.text, { color: theme.text }]}>
            Load artwork images only when requested
            to reduce mobile data usage.
          </Text>
        </View>

        <Text style={[styles.text, { color: theme.text }]}>
          Settings are saved on this device.
        </Text>

        {!!message && (
          <Text
            style={[styles.text, { color: theme.text }]}
            accessibilityLiveRegion="polite"
          >
            {message}
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 8,
  },
  card: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
