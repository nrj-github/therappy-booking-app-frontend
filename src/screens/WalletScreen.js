import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

const WalletScreen = () => {
  const { user } = useContext(AuthContext);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchBalance = async () => {
    try {
      const response = await fetch(`http://192.168.1.3:3000/wallet/${user.id}`);
      const data = await response.json();
      setBalance(data.balance || 0);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  if (loading)
    return (
      <ActivityIndicator
        size="large"
        style={{ flex: 1, justifyContent: "center" }}
      />
    );

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={false} onRefresh={fetchBalance} />
      }
    >
      <View style={styles.card}>
        <Text style={styles.label}>Available Balance</Text>
        <Text style={styles.amount}>${parseFloat(balance).toFixed(2)}</Text>
      </View>
      <Text style={styles.info}>
        Earnings are automatically credited here when you mark a session as
        "Completed".
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f2f5",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#4CAF50",
    width: "100%",
    padding: 40,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  label: { color: "#fff", fontSize: 18, opacity: 0.9 },
  amount: { color: "#fff", fontSize: 48, fontWeight: "bold", marginTop: 10 },
  info: {
    marginTop: 20,
    textAlign: "center",
    color: "#666",
    fontStyle: "italic",
  },
});

export default WalletScreen;
