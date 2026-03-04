import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  name?: string;
  email?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem("user");
        
        if (!storedUser) {
          setUser(null);
          return;
        }

        // Check if it's a valid JSON object
        if (storedUser.startsWith("{") && storedUser.endsWith("}")) {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
          } catch (parseError) {
            console.error("Failed to parse user JSON:", parseError);
            // If JSON parsing fails, treat it as a plain name
            setUser({ name: storedUser });
            // Clean up the invalid data
            localStorage.setItem("user", JSON.stringify({ name: storedUser }));
          }
        } else {
          // It's a plain string, convert to user object
          setUser({ name: storedUser });
          // Update localStorage with proper JSON format
          localStorage.setItem("user", JSON.stringify({ name: storedUser }));
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        // Clear corrupted data
        localStorage.removeItem("user");
        setUser(null);
      }
    };

    initializeAuth();
  }, []);

  const login = (userData: User) => {
    try {
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    } catch (error) {
      console.error("Error saving user to localStorage:", error);
    }
  };

  const logout = () => {
    try {
      setUser(null);
      localStorage.removeItem("user");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};