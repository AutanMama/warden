import { Navigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { useAuth } from "../context/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-board">
        <LoaderCircle size={20} className="animate-spin text-muted" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
