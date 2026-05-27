import { View } from "react-native";

import { AppLogo } from "@/components/brand/AppLogo";
import { AppText } from "@/components/ui/AppText";
import { useAuthStore } from "@/modules/auth/store";

export const AppHeader = () => {
  const user = useAuthStore((state) => state.user);
  const initial = user?.profile.fullName?.charAt(0).toUpperCase() || "S";

  return (
    <View className="border-b border-border bg-surface px-5 py-4">
      <View className="flex-row items-center justify-between">
        <AppLogo />
        <View className="h-12 w-12 items-center justify-center rounded-full bg-primary">
          <AppText tone="onPrimary" weight="bold" size="lg">
            {initial}
          </AppText>
        </View>
      </View>
    </View>
  );
};
