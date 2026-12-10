import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import type { UpdateData } from "../types";
import { updateArtist } from "../services/artistService";

export const UpdateArtist = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const artist = location.state?.artist;
  const { name, email, id: artistId } = artist;

  const [formData, setFormdata] = useState<UpdateData>({
    name: name ?? "",
    email: email ?? "",
    password: "",
  });

  const [updating, setUpdating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const dataToUpdate: UpdateData = {
      ...(formData.name?.trim() !== artist.name && {
        name: formData.name?.trim(),
      }),
      ...(formData.email?.trim() !== artist.email && {
        email: formData.email?.trim(),
      }),
      ...(formData.password?.trim() && { password: formData.password }),
    };

    if (Object.keys(dataToUpdate).length === 0) {
      setError("Modifica un campo para actualizar");
      return;
    }

    setUpdating(true);
    try {
      await updateArtist(artistId, dataToUpdate);

      navigate("/mdash");
    } catch {
      setError("Error al actualizar los datos");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <section className="py-10 bg-(--color-background) px-10 min-h-screen">
      <p className="text-(--color-text-muted) uppercase text-xl mb-5">
        Panel de actualización
      </p>
      <h2 className="text-6xl  uppercase font-(family-name:--font-display) tracking-wide font-medium">
        <span className="text-(--color-accent)">Actualiza</span>
        <br />
        los datos
      </h2>
      <form
        className="w-full max-w-sm px-4 py-10 text-(--color-text-muted) flex flex-col gap-5"
        onSubmit={handleSubmit}
      >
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
              placeholder="Nueva Contraseña"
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
          type="submit"
          disabled={updating}
          className="w-full bg-(--color-accent) py-3 mt-3 rounded-lg text-(--color-text) text-xl border border-(--color-accent) hover:bg-transparent transition-colors duration-300"
        >
          {updating ? "Actualizando" : "Actualizar"}
        </button>
        {error && (
          <p className="w-full py-4 bg-red-500 text-(--color-text) text-lg rounded-lg text-center">
            {error}
          </p>
        )}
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
