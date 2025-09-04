import { createAuthStyles } from "@/assets/styles/auth.styles";
import { COLORS } from "@/constants/xolors";
import { useTheme } from "@/context/ThemeContext";
import { useClerk } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
// import * as Linking from "expo-linking";
import { Alert, TouchableOpacity } from "react-native";

export const SignOutButton = () => {
  // Use `useClerk()` to access the `signOut()` function
  const { signOut } = useClerk();
  const { theme } = useTheme();
  const styles = createAuthStyles(theme);
  const handleSignOut = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => signOut },
    ]);
  };

  return (
    <TouchableOpacity onPress={handleSignOut} style={styles.home.logoutButton}>
      <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
    </TouchableOpacity>
  );
};
