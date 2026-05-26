import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { MainTabParamList } from "@/app/navigation/types";
import { HomeScreen } from "@/app/screens/HomeScreen";
import { useThemeTokens } from "@/hooks/useThemeTokens";
import { DiscoverScreen } from "@/modules/user/screens/DiscoverScreen";
import { NetworkScreen } from "@/modules/user/screens/NetworkScreen";
import { ProfileScreen } from "@/modules/profile/screens/ProfileScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainNavigator = () => {
  const colors = useThemeTokens();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border
        }
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Feed" }} />
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Network" component={NetworkScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
