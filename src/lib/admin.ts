import { useEffect, useState } from "react";

const KEY = "sarit.admin.v1";
const PASSWORD = "sarit2026"; // default admin password

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsAdmin(localStorage.getItem(KEY) === "1");
  }, []);
  const login = (pw: string) => {
    if (pw === PASSWORD) {
      localStorage.setItem(KEY, "1");
      setIsAdmin(true);
      return true;
    }
    return false;
  };
  const logout = () => {
    localStorage.removeItem(KEY);
    setIsAdmin(false);
  };
  return { isAdmin, login, logout };
}

export const ADMIN_PASSWORD_HINT = "Default password: sarit2026";
