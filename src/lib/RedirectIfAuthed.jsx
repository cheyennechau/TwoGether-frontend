import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";

const RedirectIfAuthed = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/home" replace /> : <Outlet />;
}

export default RedirectIfAuthed;