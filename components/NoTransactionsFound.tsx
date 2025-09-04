import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { COLORS } from "@/constants/xolors";
import { createAuthStyles } from "@/assets/styles/auth.styles";
import { useTheme } from "@/context/ThemeContext";

const NoTransactionsFound = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = createAuthStyles(theme);

  return (
    <View style={styles.home.emptyState}>
      <Ionicons
        name="receipt-outline"
        size={60}
        color={COLORS.textLight}
        style={styles.home.emptyStateIcon}
      />
      <Text style={styles.home.emptyStateTitle}>No transactions yet</Text>

      <Text style={styles.home.emptyStateText}>
        Start tracking your finances by adding your first transaction
      </Text>

      <TouchableOpacity
        style={styles.home.emptyStateButton}
        onPress={() => router.push("/create")}
      >
        <Ionicons name="add-circle" size={18} color={COLORS.white} />

        <Text style={styles.home.emptyStateButtonText}>Add Transaction</Text>
      </TouchableOpacity>
    </View>
  );
};
export default NoTransactionsFound;
