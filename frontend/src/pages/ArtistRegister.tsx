import type { RegisterData } from "../types/auth";
import { useState } from "react";
import { createArtist } from "../services/artistService";
import { useNavigate, Link } from "react-router-dom";

export const ArtistRegister = () => {
  const [formData, setFormData] = useState<RegisterData>({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createArtist(formData);

      navigate("/mdash");
    } catch {
      setError("Error en la creación del Artista");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="bg-(--color-background) min-h-screen flex flex-col items-center py-10 px-10">
      <h2 className="text-(--color-text) font-(family-name:--font-display) uppercase text-5xl self-start tracking-wide">
        Registro
        <br />
        de <span className="text-(--color-accent)  tracking-wide">Artista</span>
      </h2>
      <form
        className="flex flex-col w-full py-10 gap-5 max-w-sm my-8 text-(--color-text-muted)"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
            }}
            required
            className="w-full border border-(--color-border) bg-(--color-surface-raised) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
            }}
            className="w-full border border-(--color-border) bg-(--color-surface-raised) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password">Contraseña</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              required
              value={formData.password}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
              }}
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
          disabled={loading}
          className="bg-(--color-accent) py-3 rounded-md text-(--color-text) uppercase mt-4 border border-transparent hover:bg-transparent active:bg-transparent  hover:border-(--color-accent) active:border-(--color-accent) active:scale-95 transition-colors duration-300"
        >
          {!loading ? "Registrar" : "Creando Artista"}
        </button>
        {error && <p>{error}</p>}
      </form>
      <Link to={"/mdash"} className="flex flex-row gap-2 justify-center ">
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

        <p className="text-(--color-text-muted) text-xl">Panel de gestión</p>
      </Link>
    </section>
  );
};
