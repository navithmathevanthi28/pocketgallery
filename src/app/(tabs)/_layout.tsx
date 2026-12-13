import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "#333333",
        tabBarActiveBackgroundColor: "#000000",
        tabBarInactiveBackgroundColor: "#E6E6E6",
        tabBarShowIcon: false,
        tabBarLabelPosition: "beside-icon",
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: "bold",
        },
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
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
