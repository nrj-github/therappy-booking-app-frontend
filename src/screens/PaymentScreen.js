import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PaymentScreen = ({ route, navigation }) => {
  const { bookingData } = route.params;
  const [loading, setLoading] = useState(false);

  const processPayment = async () => {
    setLoading(true);
    try {
      // Calling the booking API only AFTER "payment" succeeds
      const response = await fetch("http://192.168.1.3:3000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        Alert.alert("Payment Successful", "Your session is confirmed!", [
          {
            text: "Go to My Sessions",
            onPress: () => navigation.navigate("MySessions"),
          },
        ]);
      }
    } catch (error) {
      Alert.alert("Error", "Payment processing failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <View style={styles.receipt}>
        <Text style={styles.row}>Therapist: {bookingData.therapistName}</Text>
        <Text style={styles.row}>Duration: {bookingData.duration}hr</Text>
        <View style={styles.hr} />
        <Text style={styles.total}>
          Total: ${bookingData.totalPrice.toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.payBtn, loading && { backgroundColor: "#ccc" }]}
        onPress={processPayment}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.payBtnText}>Pay Now (Mock)</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  receipt: {
    padding: 20,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  row: { fontSize: 18, marginBottom: 10, color: "#444" },
  hr: { height: 1, backgroundColor: "#ddd", marginVertical: 15 },
  total: { fontSize: 22, fontWeight: "bold", color: "#2e7d32" },
  payBtn: {
    marginTop: 40,
    backgroundColor: "#2e7d32",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  payBtnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});

export default PaymentScreen;
