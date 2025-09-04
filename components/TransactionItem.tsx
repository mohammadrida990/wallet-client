import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatDate } from "../lib/utils";
import { COLORS } from "@/constants/xolors";
import { useTheme } from "@/context/ThemeContext";
import { createAuthStyles } from "@/assets/styles/auth.styles";

const CATEGORY_ICONS = {
  "Food & Drinks": "fast-food",
  Shopping: "cart",
  Transportation: "car",
  Entertainment: "film",
  Bills: "receipt",
  Income: "cash",
  Other: "ellipsis-horizontal",
} as any;

export const TransactionItem = ({ item, onDelete }: any) => {
  const isIncome = parseFloat(item.amount) > 0;
  const iconName = CATEGORY_ICONS[item.category] || "pricetag-outline";

  const { theme } = useTheme();
  const styles = createAuthStyles(theme);

  return (
    <View style={styles.home.transactionCard} key={item.id}>
      <TouchableOpacity style={styles.home.transactionContent}>
        <View style={styles.home.categoryIconContainer}>
          <Ionicons
            name={iconName}
            size={22}
            color={isIncome ? COLORS.income : COLORS.expense}
          />
        </View>

        <View style={styles.home.transactionLeft}>
          <Text style={styles.home.transactionTitle}>{item.title}</Text>

          <Text style={styles.home.transactionCategory}>{item.category}</Text>
        </View>

        <View style={styles.home.transactionRight}>
          <Text
            style={[
              styles.home.transactionAmount,
              { color: isIncome ? COLORS.income : COLORS.expense },
            ]}
          >
            {isIncome ? "+" : "-"}$
            {Math.abs(parseFloat(item.amount)).toFixed(2)}
          </Text>

          <Text style={styles.home.transactionDate}>
            {formatDate(item.created_at)}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.home.deleteButton}
        onPress={() => onDelete(item.id)}
      >
        <Ionicons name="trash-outline" size={20} color={COLORS.expense} />
      </TouchableOpacity>
    </View>
  );
};
