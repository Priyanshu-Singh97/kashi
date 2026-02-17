"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { User } from "./types";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, role: "visitor" | "guide") => boolean;
  logout: () => void;
  showAuth: "login" | "register" | null;
  setShowAuth: (v: "login" | "register" | null) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Demo users for prototype (in production, use a real database + bcrypt hashing)
const DEMO_USERS: (User & { password: string })[] = [
  { id: "u1", name: "Arjun Verma", email: "arjun@demo.com", role: "visitor", password: "demo123" },
  { id: "u2", name: "Ramesh Pandey", email: "ramesh@demo.com", role: "guide", password: "demo123" },
  { id: "u3", name: "Admin", email: "admin@demo.com", role: "admin", password: "admin123" },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState<"login" | "register" | null>(null);
  const [users, setUsers] = useState(DEMO_USERS);

  const login = useCallback(
    (email: string, password: string): boolean => {
      const found = users.find((u) => u.email === email && u.password === password);
      if (found) {
        const { password: _, ...userData } = found;
        setUser(userData);
        setShowAuth(null);
        return true;
      }
      return false;
    },
    [users]
  );

  const register = useCallback(
    (name: string, email: string, password: string, role: "visitor" | "guide"): boolean => {
      if (users.some((u) => u.email === email)) return false;
      const newUser = { id: `u${Date.now()}`, name, email, role, password };
      setUsers((prev) => [...prev, newUser]);
      const { password: _, ...userData } = newUser;
      setUser(userData);
      setShowAuth(null);
      return true;
    },
    [users]
  );

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, showAuth, setShowAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
