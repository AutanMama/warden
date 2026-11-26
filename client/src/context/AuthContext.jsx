import { useEffect, useState } from "react";
import api from "../api/client";
import { AuthContext } from "./authContextValue";


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Only wait on the server when there's a saved session to check.
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem("warden_token")));

  useEffect(() => {
    if (!localStorage.getItem("warden_token")) return;
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem("warden_token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("warden_token", res.data.token);
    setUser(res.data.user);
    return res.data.user;
  }

  function logout() {
    localStorage.removeItem("warden_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
