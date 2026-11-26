import { createContext } from "react";

// Shared by AuthProvider (AuthContext.jsx) and useAuth (useAuth.js).
export const AuthContext = createContext(null);
