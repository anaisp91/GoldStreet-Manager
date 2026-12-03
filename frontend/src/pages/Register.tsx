import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import type { RegisterData } from "../types";
import { registerUser } from "../services/authService";

export const Register = () => {
  const [formData, setFormData] = useState<RegisterData>({
    name: "",
    email: "",
    password: "",
  });
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await registerUser(formData);
      setOk(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      if (axios.isAxiosError<{ message: string }>(error)) {
        setError(error.response?.data?.message ?? "Error al registrarse");
      } else {
        setError("Ha ocurrido un error durante el registro");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="bg-(--color-background) py-4 text-(--color-accent) flex flex-row px-10  items-center">
        <p className="text-(--color-accent) font-(family-name:--font-display) uppercase tracking-widest text-2xl">
          Traça
        </p>
      </header>
      <main className="min-h-screen bg-(--color-background) text-(--color-text-muted) flex flex-col py-20 items-center">
        <h1 className="pb-10 text-5xl text-(--color-text) font-(family-name:--font-display) uppercase tracking-wide font-medium">
          Registro
        </h1>
        <p className="px-10 text-center text-lg">
          <span className="text-(--color-accent) ">
            ¿Gestionas un estudio de tatuajes?{" "}
          </span>
          Regístrate para centralizar las fotografías de tu equipo.
        </p>
        <form
          className="w-full max-w-sm px-6 flex flex-col gap-5 my-8 "
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password">Contraseña</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
                className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
              />
              <button
                className="absolute top-3 right-3"
                type="button"
                aria-label={
                  showPassword ? "Ocultar Contraseña" : "Mostrar constraseña"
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
          <button
            type="submit"
            disabled={loading || ok}
            className="bg-(--color-accent) py-3 text-(--color-text) uppercase rounded-md mt-4 border border-transparent hover:bg-transparent active:bg-transparent  hover:border-(--color-accent) active:border-(--color-accent) active:scale-95 transition-colors duration-300"
          >
            {loading ? "Registrando..." : "Crear cuenta"}
          </button>
          {error && <p>{error}</p>}
          {ok && <p>Registro completado correctamente, redirigiendo</p>}
        </form>

        <div className="mt-4 text-center">
          <p className="text-lg">¿Ya tienes cuenta?</p>
          <Link
            to="/login"
            className="text-(--color-accent) text-lg hover:text-(--color-text)"
          >
            Login
          </Link>
        </div>
      </main>
    </>
  );
};
