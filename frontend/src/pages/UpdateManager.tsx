import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { updateMe } from "../services/authService";
import type { UpdateData } from "../types";
import { useNavigate, Link } from "react-router-dom";

export const UpdateManager = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("Contexto no disponible");
  }
  const { user, refreshUser } = context;

  const navigate = useNavigate();
  const [formData, setFormData] = useState<UpdateData>({});

  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Preparacion de datos que vamos a enviar
    const dataToUpdate: UpdateData = {
      ...(formData.name?.trim() && { name: formData.name.trim() }),
      ...(formData.email?.trim() && { email: formData.email.trim() }),
      ...(formData.password?.trim() && { password: formData.password }),
    };

    if (Object.keys(dataToUpdate).length === 0) {
      setError("Modifica al menos un campo para continuar");
      return;
    }

    setUpdating(true);

    try {
      await updateMe(dataToUpdate);
      await refreshUser();
      navigate("/mdash");
    } catch {
      setError("Error al actualizar los datos");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <section className="min-h-screen py-10 px-10 bg-(--color-background)">
      <p className="text-(--color-text-muted) uppercase text-xl mb-5">
        Panel de actualizacion
      </p>
      <h2 className="text-6xl text-(--color-text) uppercase font-(family-name:--font-display)">
        <span className="text-(--color-accent)"> Actualiza</span>
        <br /> los campos
      </h2>
      <form
        className=" w-full max-w-sm flex flex-col px-4  py-10 gap-5 text-(--color-text-muted)"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            value={formData.name ?? user?.name ?? ""}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={formData.email ?? user?.email ?? ""}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password">Contraseña</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Nueva contraseña"
              value={formData.password ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
            />
            <button
              className="absolute top-3 right-3"
              type="button"
              aria-label={
                showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
              }
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-eye preview-icon"
                >
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-eye-off preview-icon"
                >
                  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                  <path d="m2 2 20 20" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {error && (
          <p className="text-center text-(--color-text) bg-red-500 rounded-lg">
            {error}
          </p>
        )}
        <button
          className="w-full bg-(--color-accent) py-3 mt-3 rounded-lg text-(--color-text) text-xl border border-(--color-accent) hover:bg-transparent transition-colors duration-300"
          disabled={updating}
        >
          {updating ? "Actualizando..." : "Actualizar"}
        </button>
      </form>
      <Link to={"/mdash"} className="flex flex-row gap-2 justify-center py-10">
        <svg
          className="w-7 h-7 text-(--color-text-muted)"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 12h14M5 12l4-4m-4 4 4 4"
          />
        </svg>

        <p className="text-(--color-text-muted) text-xl ">Panel de gestión</p>
      </Link>
    </section>
  );
};
