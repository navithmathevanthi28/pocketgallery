import { Tabs } from "expo-router";
import { useSettings } from "../../hooks/useSettings";

export default function TabLayout() {
  const { theme } = useSettings();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.buttonText,
        tabBarInactiveTintColor: theme.text,
        tabBarActiveBackgroundColor: theme.button,
        tabBarInactiveBackgroundColor: theme.inactive,
        tabBarIcon: () => null,
        tabBarLabelPosition: "beside-icon",
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: "bold",
        },
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.border,
          height: 85,
          paddingTop: 8,
          paddingBottom: 20,
        },
        tabBarItemStyle: {
          borderRadius: 8,
          marginHorizontal: 4,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Search" }} />
      <Tabs.Screen name="saved" options={{ title: "Saved" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
    </Tabs>
  );
}
