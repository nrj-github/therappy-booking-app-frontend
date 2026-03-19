import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const TherapistList = ({ navigation }) => {
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://192.168.1.3:3000/therapists")
      .then((res) => res.json())
      .then((data) => {
        setTherapists(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <ActivityIndicator size="large" color="#2196f3" style={{ flex: 1 }} />
    );

  return (
    <View style={styles.container}>
      {/* ADD THIS: Navigation to My Sessions */}
      <TouchableOpacity
        style={styles.sessionsHeaderBtn}
        onPress={() => navigation.navigate("MySessions")}
      >
        <Text style={styles.sessionsHeaderText}>
          View My Booked Sessions 📅
        </Text>
      </TouchableOpacity>

      <FlatList
        data={therapists}
        contentContainerStyle={{ padding: 15 }} // Better spacing
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("Booking", {
                therapist: {
                  id: item.id,
                  name: item.name,
                  price: item.price_per_hour,
                },
              })
            }
          >
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.specialty}>{item.specialization}</Text>
            </View>
            <View style={styles.rightSide}>
              <Text style={styles.price}>${item.price_per_hour}/hr</Text>
              <Text style={styles.bookNow}>Book Now ›</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  sessionsHeaderBtn: {
    backgroundColor: "#2196f3",
    padding: 15,
    margin: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  sessionsHeaderText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  name: { fontSize: 18, fontWeight: "bold" },
  specialty: { color: "#666", marginTop: 4 },
  price: { fontSize: 16, fontWeight: "bold", color: "#2196f3" },
  rightSide: { alignItems: "flex-end", justifyContent: "center" },
  bookNow: { color: "#2196f3", fontSize: 12, marginTop: 5, fontWeight: "600" },
});

export default TherapistList;
