import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import {
  Alert,
  FlatList,
  Image,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SignOutButton } from "@/components/SignOutButton";
import { useTransactions } from "../../hooks/useTransactions";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import PageLoader from "@/components/PageLoader";
import BalanceCard from "@/components/BalanceCard";
import { TransactionItem } from "@/components/TransactionItem";
import NoTransactionsFound from "@/components/NoTransactionsFound";
import { useTheme } from "@/context/ThemeContext";
import { createAuthStyles } from "@/assets/styles/auth.styles";

export default function Page() {
  const { user } = useUser();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const { transactions, summary, isLoading, loadData, deleteTransaction } =
    useTransactions(user ? user.id : "");

  const { theme } = useTheme();
  const styles = createAuthStyles(theme);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Transaction",
      "Are you sure you want to delete this transaction?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  if (isLoading && !refreshing) return <PageLoader />;

  return (
    <View style={styles.home.container}>
      <View style={styles.home.content}>
        <View style={styles.home.header}>
          <View style={styles.home.headerLeft}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.home.headerLogo}
              resizeMode="contain"
            />
            {/* <ThemeSwitcher /> */}
            <View style={styles.home.welcomeContainer}>
              <Text style={styles.home.welcomeText}>Welcome,</Text>

              <Text style={styles.home.usernameText}>
                {user?.emailAddresses[0]?.emailAddress.split("@")[0]}
              </Text>
            </View>
          </View>

          <View style={styles.home.headerRight}>
            <TouchableOpacity
              style={styles.home.addButton}
              onPress={() => router.push("/create")}
            >
              <Ionicons name="add" size={20} color="#FFF" />

              <Text style={styles.home.addButtonText}>Add</Text>
            </TouchableOpacity>

            <View>
              {/* <ThemeSwitcher /> */}

              <SignOutButton />
            </View>
          </View>
        </View>

        <BalanceCard summary={summary} />

        <View style={styles.home.transactionsHeaderContainer}>
          <Text style={styles.home.sectionTitle}>Recent Transactions</Text>
        </View>
      </View>

      {/* FlatList is a performant way to render long lists in React Native. */}
      {/* it renders items lazily — only those on the screen. */}
      <FlatList
        style={styles.home.transactionsList}
        contentContainerStyle={styles.home.transactionsListContent}
        data={transactions}
        renderItem={({ item }) => (
          <TransactionItem item={item} onDelete={handleDelete} />
        )}
        ListEmptyComponent={<NoTransactionsFound />}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
