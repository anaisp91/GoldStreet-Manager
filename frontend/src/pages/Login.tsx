import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { LoginData } from "../types";
import { AuthContext } from "../contexts/AuthContext";
import axios from "axios";

export const Login = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("El contexto no está disponible");
  }

  const { login, loading } = context;

  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });

  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    try {
      const loggedUser = await login(formData);
      setOk(true);
      setTimeout(() => {
        if (loggedUser.role === "manager") {
          navigate("/mdash");
        } else if (loggedUser.role === "artist") {
          navigate("/adash");
        }
      }, 2000);
    } catch (error) {
      if (axios.isAxiosError<{ message: string }>(error)) {
        setError(error.response?.data?.message ?? "Error al hacer login");
      } else {
        setError("Ha ocurrido un error durante el login");
      }
    }
  };
  return (
    <>
      <header className="bg-(--color-background) py-4  flex flex-row px-10  items-center">
        <p className="text-(--color-accent) font-(family-name:--font-display) uppercase tracking-widest text-3xl">
          Traça
        </p>
      </header>
      <main className="min-h-screen bg-(--color-background) text-(--color-text-muted) flex flex-col py-10 items-center">
        <h1 className="pb-10 text-6xl text-(--color-text) uppercase tracking-wider font-(family-name:--font-display) font-medium">
          Login
        </h1>
        <p className="px-10 text-center text-(--color-text-muted) text-lg">
          <span className="text-(--color-accent) ">Inicia sesión </span>y
          empieza a compartir.
        </p>
        <form
          className="w-full max-w-sm px-6 flex flex-col gap-5 my-10"
          onSubmit={handleSubmit}
        >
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
              className="w-full border border-(--color-border) bg-(--color-surface-raised) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent) "
            />
          </div>
          <div className="flex flex-col gap-2 ">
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
                className="w-full border border-(--color-border) bg-(--color-surface-raised) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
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
          <button
            type="submit"
            disabled={loading || ok}
            className="bg-(--color-accent) py-3 text-(--color-text) uppercase rounded-md mt-4 border border-transparent hover:bg-transparent active:bg-transparent  hover:border-(--color-accent) active:border-(--color-accent) active:scale-95 transition-colors duration-300 
            "
          >
            {loading ? "Iniciando sesión" : "Inicia sesión"}
          </button>
          {error && (
            <p className="text-center text-(--color-text) bg-red-600/60 py-3 rounded-lg">
              {error}
            </p>
          )}
          {ok && (
            <p className="text-center text-(--color-text)">Redirigiendo...</p>
          )}
        </form>
        <div className="text-center">
          <p className="text-base text-(--color-text-muted)">
            ¿No tienes cuenta?
          </p>
          <Link
            to="/register"
            className="text-(--color-accent) text-base hover:text-(--color-text) transition-colors duration-300"
          >
            Regístrate
          </Link>
        </div>
      </main>
    </>
  );
};
