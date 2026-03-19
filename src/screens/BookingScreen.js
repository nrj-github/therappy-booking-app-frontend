import { useContext, useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

const BookingScreen = ({ route, navigation }) => {
  const { therapist } = route.params;
  const { user } = useContext(AuthContext);

  const [duration, setDuration] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);

  // Date & Time State
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "04:00 PM",
    "06:00 PM",
  ];

  useEffect(() => {
    const rate = therapist.price_per_hour || therapist.price || 0;
    setTotalPrice(rate * duration);
  }, [duration]);

  const handleProceedToPayment = () => {
    const bookingData = {
      patientId: user.id,
      therapistId: therapist.id,
      duration: duration,
      totalPrice: totalPrice,
      therapistName: therapist.name,
      scheduledAt: `${selectedDate} ${selectedTime}`, // Passing Date and Time
    };
    navigation.navigate("Payment", { bookingData });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book {therapist.name}</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Duration Selection */}
        <View style={styles.summaryCard}>
          <Text style={styles.label}>
            Rate: ${therapist.price_per_hour || therapist.price}/hr
          </Text>
          <Text style={styles.label}>Select Duration:</Text>
          <View style={styles.row}>
            {[0.5, 1, 2].map((d) => (
              <TouchableOpacity
                key={d}
                style={[styles.dBtn, duration === d && styles.activeBtn]}
                onPress={() => setDuration(d)}
              >
                <Text
                  style={[styles.btnText, duration === d && styles.activeText]}
                >
                  {d === 0.5 ? "30m" : d + "hr"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Slot Selection */}
        <View style={[styles.summaryCard, { marginTop: 20 }]}>
          <Text style={styles.label}>Select Available Time Slot:</Text>
          <View style={styles.timeGrid}>
            {timeSlots.map((slot) => (
              <TouchableOpacity
                key={slot}
                style={[
                  styles.timeBtn,
                  selectedTime === slot && styles.activeBtn,
                ]}
                onPress={() => setSelectedTime(slot)}
              >
                <Text
                  style={[
                    styles.btnText,
                    selectedTime === slot && styles.activeText,
                  ]}
                >
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.totalLabel}>
          Date: {selectedDate} | Time: {selectedTime}
        </Text>
        <Text style={styles.totalAmount}>${totalPrice.toFixed(2)}</Text>

        <TouchableOpacity
          style={styles.bookBtn}
          onPress={handleProceedToPayment}
        >
          <Text style={styles.bookBtnText}>Proceed to Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  header: { fontSize: 26, fontWeight: "bold", marginBottom: 20, color: "#333" },
  summaryCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },
  label: { fontSize: 16, color: "#666", marginBottom: 15, fontWeight: "600" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  dBtn: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginHorizontal: 5,
    borderRadius: 10,
  },
  timeBtn: {
    width: "30%",
    padding: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
    borderRadius: 10,
  },
  activeBtn: { backgroundColor: "#2196f3", borderColor: "#2196f3" },
  btnText: { fontSize: 14, color: "#333" },
  activeText: { color: "#fff", fontWeight: "bold" },
  footer: {
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },
  totalLabel: { textAlign: "center", fontSize: 14, color: "#666" },
  totalAmount: {
    textAlign: "center",
    fontSize: 32,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 15,
  },
  bookBtn: {
    backgroundColor: "#4CAF50",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  bookBtnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});

export default BookingScreen;
