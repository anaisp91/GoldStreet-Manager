import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export const HomeRedirect = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("Contexto no disponible");
  }

  const { loading, user } = context;

  if (loading) {
    return <p>Cargando usuario...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "manager") {
    return <Navigate to="/mdash" replace />;
  }

  if (user.role === "artist") {
    return <Navigate to="/adash" replace />;
  }

  return null;
};
