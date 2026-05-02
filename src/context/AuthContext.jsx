import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // 🔥 BYPASS MODE - Change to false when you want real auth back
  const [user] = useState({
    uid: "bypass-user",
    email: "user@gmail.com",
    name: "Test User",
    userType: "user"   // Change to "organizer" or "superadmin" to test other dashboards
  });

  const loading = false;

  return (
    <AuthContext.Provider value={{ user, userType: user.userType, loading }}>
      {children}
    </AuthContext.Provider>
  );
};