import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

const MySessions = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUserSessions = async () => {
    try {
      const response = await fetch(
        `http://192.168.1.3:3000/booking/user/${user.id}`,
      );
      const data = await response.json();

      // SORTING LOGIC:
      // We give weights to statuses: Pending (0), Accepted (1), Completed (2), Rejected (3)
      // This ensures Pending is always at the top and Completed moves down.
      const statusOrder = {
        pending: 0,
        accepted: 1,
        completed: 2,
        rejected: 3,
      };

      const sortedData = data.sort((a, b) => {
        const orderA = statusOrder[a.status?.toLowerCase()] ?? 99;
        const orderB = statusOrder[b.status?.toLowerCase()] ?? 99;
        return orderA - orderB;
      });

      setSessions(sortedData);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) fetchUserSessions();
  }, [user?.id]);

  const renderSession = ({ item }) => {
    const getStatusColor = (status) => {
      switch (status?.toLowerCase()) {
        case "completed":
          return "#4CAF50"; // Green
        case "accepted":
          return "#2196F3"; // Blue
        case "rejected":
          return "#F44336"; // Red
        default:
          return "#FF9800"; // Orange (Pending)
      }
    };

    // Patient can chat if the status is Accepted OR Completed
    const canChat =
      item.status?.toLowerCase() === "accepted" ||
      item.status?.toLowerCase() === "completed";

    return (
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.therapistName}>
            Therapist: {item.therapistName}
          </Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) },
            ]}
          >
            <Text style={styles.statusText}>{item.status || "Pending"}</Text>
          </View>
        </View>

        <Text style={styles.timeText}>📅 Scheduled: {item.scheduled_at}</Text>
        <Text style={styles.details}>
          Duration: {item.duration} hr | Price: ${item.total_price}
        </Text>

        {canChat && (
          <TouchableOpacity
            style={styles.chatBtn}
            onPress={() =>
              navigation.navigate("Chat", {
                receiverId: item.therapist_id,
                receiverName: item.therapistName,
              })
            }
          >
            <Text style={styles.chatBtnText}>Chat with Doctor 💬</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Therapy Sessions</Text>
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderSession}
        ListEmptyComponent={
          <Text style={styles.empty}>No sessions booked yet.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f5f5f5" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  therapistName: { fontSize: 18, fontWeight: "bold" },
  timeText: { fontSize: 15, color: "#444", marginBottom: 5 },
  details: { fontSize: 14, color: "#666" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 5 },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    textTransform: "capitalize",
  },
  chatBtn: {
    backgroundColor: "#9c27b0",
    padding: 10,
    borderRadius: 5,
    marginTop: 12,
    alignItems: "center",
  },
  chatBtnText: { color: "#fff", fontWeight: "bold" },
  empty: { textAlign: "center", marginTop: 50, color: "#999" },
});

export default MySessions;
