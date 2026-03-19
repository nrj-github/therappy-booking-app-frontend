import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { AuthProvider } from "./src/context/AuthContext";

// Screens
import BookingScreen from "./src/screens/BookingScreen";
import ChatScreen from "./src/screens/ChatScreen";
import LoginScreen from "./src/screens/LoginScreen";
import MySessions from "./src/screens/MySessions";
import PaymentScreen from "./src/screens/PaymentScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import TherapistDashboard from "./src/screens/TherapistDashboard";
import TherapistList from "./src/screens/TherapistList";
import WalletScreen from "./src/screens/WalletScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerStyle: { backgroundColor: "#2196f3" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
          }}
        >
          {/* Auth Flow */}
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ title: "Create Account" }}
          />

          {/* Patient Flow */}
          <Stack.Screen
            name="TherapistList"
            component={TherapistList}
            options={{ title: "Find a Therapist" }}
          />
          <Stack.Screen
            name="Booking"
            component={BookingScreen}
            options={{ title: "Book Session" }}
          />

          {/* Therapist Flow */}
          <Stack.Screen
            name="TherapistDashboard"
            component={TherapistDashboard}
            options={{ title: "My Schedule" }}
          />
          <Stack.Screen
            name="Wallet"
            component={WalletScreen}
            options={{ title: "My Earnings" }}
          />

          {/* Common */}
          <Stack.Screen
            name="Chat"
            component={ChatScreen}
            options={{ title: "Messages" }}
          />
          <Stack.Screen
            name="Payment"
            component={PaymentScreen}
            options={{ title: "Complete Payment" }}
          />

          <Stack.Screen
            name="MySessions"
            component={MySessions}
            options={{ title: "My Bookings" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
