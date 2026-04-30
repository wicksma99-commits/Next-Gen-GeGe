import { useState, useEffect } from "react";
import type { User } from "@/types";
import { MOCK_USER } from "@/constants/mockData";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("gege_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = () => {
    localStorage.setItem("gege_user", JSON.stringify(MOCK_USER));
    setUser(MOCK_USER);
  };

  const logout = () => {
    localStorage.removeItem("gege_user");
    setUser(null);
  };

  return { user, isLoading, login, logout };
}
