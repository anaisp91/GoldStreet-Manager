import { useState } from "react";
import { useLocation } from "react-router-dom";
import type { UpdateData } from "../types";

export const UpdateArtist = () => {
  const location = useLocation();
  const artist = location.state?.artist;
  const { name, email } = artist;

  const [formData, setFormdata] = useState<UpdateData>({
    name: name ?? "",
    email: email ?? "",
    password: "",
  });

  const [updating, setUpdating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <section className="py-10 bg-(--color-background) px-10 min-h-screen">
      <p className="text-(--color-text-muted) uppercase text-lg mb-5">
        Panel de actualización
      </p>
      <h2 className="text-5xl  uppercase font-(family-name:--font-display) tracking-wide font-medium">
        <span className="text-(--color-accent)">Actualiza</span>
        <br />
        los datos
      </h2>
      <form className="w-full max-w-sm px-4 py-10 text-(--color-text-muted) flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormdata({ ...formData, name: e.target.value })}
            className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) =>
              setFormdata({ ...formData, email: e.target.value })
            }
            className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div>
          <label htmlFor="password">Contraseña</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={formData.password ?? ""}
              onChange={(e) =>
                setFormdata({ ...formData, password: e.target.value })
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
        <button
          type="button"
          className="w-full bg-(--color-accent) py-3 mt-3 rounded-lg text-(--color-text) text-xl border border-(--color-accent) hover:bg-transparent transition-colors duration-300"
        >
          Actualizar
        </button>
      </form>
    </section>
  );
};
