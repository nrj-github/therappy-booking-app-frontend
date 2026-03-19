import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

const TherapistDashboard = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    try {
      const response = await fetch(
        `http://192.168.1.3:3000/booking/therapist/${user.id}`,
      );
      if (!response.ok) return;

      const data = await response.json();
      setSessions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) fetchSessions();
  }, [user?.id]);

  const handleStatusUpdate = async (sessionId, newStatus, amount) => {
    try {
      const response = await fetch("http://192.168.1.3:3000/booking/status", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: sessionId,
          status: newStatus,
          therapistId: user.id,
          amount: amount,
        }),
      });

      if (response.ok) {
        // --- FIX STARTS HERE ---
        // If rejected or completed, remove it from the local list immediately
        if (newStatus === "rejected" || newStatus === "completed") {
          setSessions((prev) => prev.filter((s) => s.id !== sessionId));
        } else {
          // If accepted, just refresh the whole list to move it to "Ongoing"
          fetchSessions();
        }
        // --- FIX ENDS HERE ---

        Alert.alert("Updated", `Session has been ${newStatus}.`);
      }
    } catch (error) {
      Alert.alert("Error", "Could not update status");
    }
  };

  const pendingSessions = sessions.filter(
    (s) => s.status?.toLowerCase() === "pending",
  );

  const activeSessions = sessions.filter(
    (s) => s.status?.toLowerCase() === "accepted",
  );

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.walletBtn}
        onPress={() => navigation.navigate("Wallet")}
      >
        <Text style={styles.walletBtnText}>View My Wallet 💰</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>New Booking Requests</Text>
      <FlatList
        data={pendingSessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>Patient: {item.patientName}</Text>
            <Text style={styles.timeText}>
              📅 Scheduled: {item.scheduled_at}
            </Text>
            <Text style={styles.details}>
              Duration: {item.duration}hr | Total: ${item.total_price}
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() =>
                  handleStatusUpdate(item.id, "accepted", item.total_price)
                }
              >
                <Text style={styles.btnText}>Accept</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => handleStatusUpdate(item.id, "rejected", 0)}
              >
                <Text style={styles.btnText}>Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No new requests.</Text>}
      />

      <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
        Ongoing Sessions
      </Text>
      <FlatList
        data={activeSessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              Session #{item.id} with {item.patientName}
            </Text>
            <Text style={styles.timeText}>⏰ Time: {item.scheduled_at}</Text>

            <TouchableOpacity
              style={styles.chatBtn}
              onPress={() =>
                navigation.navigate("Chat", {
                  receiverId: item.patient_id,
                  receiverName: item.patientName,
                })
              }
            >
              <Text style={styles.btnText}>Chat with Patient 💬</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.completeBtn}
              onPress={() =>
                handleStatusUpdate(item.id, "completed", item.total_price)
              }
            >
              <Text style={styles.btnText}>Mark Completed & Get Paid</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No active sessions.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f5f5f5" },
  walletBtn: {
    backgroundColor: "#ff9800",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  walletBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: { fontSize: 17, fontWeight: "bold", marginBottom: 5 },
  timeText: {
    fontSize: 15,
    color: "#2196f3",
    fontWeight: "bold",
    marginVertical: 4,
  },
  details: { fontSize: 14, color: "#666", marginBottom: 5 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  acceptBtn: {
    backgroundColor: "#2196f3",
    padding: 12,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
  },
  rejectBtn: {
    backgroundColor: "#f44336",
    padding: 12,
    borderRadius: 5,
    flex: 1,
    marginLeft: 5,
  },
  completeBtn: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 5,
    marginTop: 10,
  },
  chatBtn: {
    backgroundColor: "#9c27b0",
    padding: 12,
    borderRadius: 5,
    marginTop: 10,
  },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  empty: { textAlign: "center", color: "#999", marginTop: 10 },
});

export default TherapistDashboard;
