import { View, ActivityIndicator } from "react-native";
import { COLORS } from "@/constants/xolors";
import { createAuthStyles } from "@/assets/styles/auth.styles";
import { useTheme } from "@/context/ThemeContext";

const PageLoader = () => {
  const { theme } = useTheme();
  const styles = createAuthStyles(theme);

  return (
    <View style={styles.home.loadingContainer}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
};
export default PageLoader;
