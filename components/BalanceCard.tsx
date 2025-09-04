import { View, Text } from "react-native";
import { COLORS } from "@/constants/xolors";
import { useTheme } from "@/context/ThemeContext";
import { createAuthStyles } from "@/assets/styles/auth.styles";

const BalanceCard = ({
  summary,
}: {
  summary: {
    income: number;
    balance: number;
    expense: number;
  };
}) => {
  const { theme } = useTheme();
  const styles = createAuthStyles(theme);
  return (
    <View style={styles.home.balanceCard}>
      <Text style={styles.home.balanceTitle}>Total Balance</Text>

      <Text style={styles.home.balanceAmount}>
        ${summary.balance.toFixed(2)}
      </Text>

      <View style={styles.home.balanceStats}>
        <View style={styles.home.balanceStatItem}>
          <Text style={styles.home.balanceStatLabel}>Income</Text>

          <Text
            style={[styles.home.balanceStatAmount, { color: COLORS.income }]}
          >
            +${summary.income.toFixed(2)}
          </Text>
        </View>

        <View style={[styles.home.balanceStatItem, styles.home.statDivider]} />

        <View style={styles.home.balanceStatItem}>
          <Text style={styles.home.balanceStatLabel}>Expenses</Text>

          <Text
            style={[styles.home.balanceStatAmount, { color: COLORS.expense }]}
          >
            -${Math.abs(summary.expense).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BalanceCard;
