import { useContext, useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

const ChatScreen = ({ route }) => {
  const { user } = useContext(AuthContext);
  const { receiverId, receiverName } = route.params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const flatListRef = useRef();

  const fetchMessages = async () => {
    try {
      const response = await fetch(
        `http://192.168.1.3:3000/chat/${user.id}/${receiverId}`,
      );
      const data = await response.json();
      setMessages(data);
    } catch (e) {
      console.error("Chat polling error:", e);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;
    try {
      const response = await fetch("http://192.168.1.3:3000/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senderId: user.id, receiverId, message: input }),
      });
      if (response.ok) {
        setInput("");
        fetchMessages();
      }
    } catch (e) {
      console.error("Send error:", e);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          onContentSizeChange={() =>
            flatListRef.current.scrollToEnd({ animated: true })
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.msgBox,
                item.sender_id === user.id ? styles.myMsg : styles.theirMsg,
              ]}
            >
              <Text style={styles.msgText}>{item.message}</Text>
            </View>
          )}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0", padding: 10 },
  msgBox: { padding: 12, borderRadius: 15, marginVertical: 5, maxWidth: "75%" },
  myMsg: { alignSelf: "flex-end", backgroundColor: "#9c27b0" },
  theirMsg: {
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  msgText: { color: (props) => (props === styles.myMsg ? "#fff" : "#000") },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: "#9c27b0",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
});

export default ChatScreen;
