import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [vendor, setVendor] = useState(
    JSON.parse(localStorage.getItem("vendor")) || null
  );

  const login = (vendorData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("vendor", JSON.stringify(vendorData));
    setVendor(vendorData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("vendor");
    setVendor(null);
  };

  return (
    <AuthContext.Provider value={{ vendor, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);