import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, name, role, email }
  const [walletBalance, setWalletBalance] = useState(0);
  const [sessions, setSessions] = useState([
    {
      id: "101",
      userId: "Patient A",
      duration: 1,
      amount: 60,
      status: "pending",
    },
  ]);

  // Function to "Login" (Mock)
  const login = (userData) => {
    setUser(userData);
    // If therapist, maybe fetch their specific balance
    if (userData.role === "therapist") setWalletBalance(500);
  };

  // Function to add money to wallet (Requirement: Mark session completed)
  const addtoWallet = (amount) => {
    setWalletBalance((prev) => prev + amount);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        walletBalance,
        addtoWallet,
        sessions,
        setSessions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
