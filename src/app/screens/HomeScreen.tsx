import { AppScreen } from "@/components/ui/AppScreen";
import { AppText } from "@/components/ui/AppText";
import { useAuthStore } from "@/modules/auth/store";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export const HomeScreen = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <AppScreen>
      <ThemeToggle className="mt-4 self-end" />
      <AppText size="2xl" weight="bold" className="mt-8">
        Startuphouze
      </AppText>
      <AppText tone="muted" className="mt-2">
        Welcome{user?.fullName ? `, ${user.fullName}` : ""}. Auth is ready; Profile is next in the module sequence.
      </AppText>
    </AppScreen>
  );
};
