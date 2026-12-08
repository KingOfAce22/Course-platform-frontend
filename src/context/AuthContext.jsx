
/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useEffect,
  useState,
} from "react";

import api from "../api";

export const AuthContext = createContext(null);

function normalizeUser(data) {
  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    role: String(data.role ?? "")
      .replace(/^ROLE_/, "")
      .trim()
      .toUpperCase(),
  };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("course_platform_token")
  );

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      const savedToken = localStorage.getItem(
        "course_platform_token"
      );

      if (!savedToken) {
        if (active) setLoading(false);
        return;
      }

      try {
        const response = await api.get("/api/auth/me");

        if (active) {
          setUser(normalizeUser(response.data));
          setToken(savedToken);
        }
      } catch (err) {
        console.log(err);
        
        if (active) {
          localStorage.removeItem("course_platform_token");
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  // Login
  const login = async (email, password) => {
    const response = await api.post("/api/auth/login", {
      email,
      password,
    });

    const data = response.data;
    const newToken = data.token;

    if (!newToken) {
      throw new Error("Login response did not contain a token.");
    }

    localStorage.setItem("course_platform_token", newToken);
    setToken(newToken);

    const loggedInUser = normalizeUser(data);
    setUser(loggedInUser);

    return loggedInUser;
  };

  // Register - only creates the account
  const register = async (data) => {
    const response = await api.post("/api/auth/register", {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
    });

    return response.data;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("course_platform_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
