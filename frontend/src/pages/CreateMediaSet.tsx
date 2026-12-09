import { useState } from "react";
import type { MediaSetFromData } from "../types";
import { createMediaSet } from "../services/mediaSetService";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export const CreateMediaSet = () => {
  const [formData, setFormData] = useState<MediaSetFromData>({
    name: "",
    description: "",
    files: [],
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const filesArray = Array.from(files);
      setFormData((prev) => ({
        ...prev,
        files: [...prev.files, ...filesArray],
      }));
    }
  };
  console.log("SET FORM DATA", formData);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = new FormData();
      data.set("name", formData.name);
      data.set("description", formData.description);
      formData.files.forEach((file) => data.append("files", file));

      console.log("Name:", data.get("name"));
      console.log("Description:", data.get("description"));
      console.log("Files:", data.getAll("files"));
      await createMediaSet(data);

      navigate("/adash");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || "Error al crear el conjunto");
      } else {
        setError("Ha ocurrido un error inesperado");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-(--color-backgroud) min-h-screen flex flex-col items-center py-10 px-10">
      <h2 className="text-(--color-text) uppercase text-5xl self-start font-(family-name:--font-display) font-medium tracking-wide">
        <span className="text-(--color-accent) tracking-wide">Crea</span>
        <br /> tu colección
      </h2>

      <form
        className="flex flex-col w-full py-2 gap-5 max-w-sm my-8 text-(--color-text-muted) text-lg"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows={6}
            cols={8}
            placeholder=" Añade info extra para el manager..."
            className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
          ></textarea>
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="file">Añade tus fotografías</label>

          <label
            htmlFor="file"
            className="cursor-pointer border border-(--color-accent) rounded-lg px-4 py-3 text-center hover:bg-(--color-accent)/10 transition-colors"
          >
            + Seleccionar fotografías
          </label>

          <input
            type="file"
            id="file"
            onChange={handleFilesChange}
            accept="image/jpeg, image/png, image/webp"
            multiple
            required
            className="hidden"
          />
        </div>
        {formData.files.length > 0 && (
          <div className="flex flex-col gap-2 mt-3">
            <p className="text-(--color-text)">
              Fotografías seleccionadas ({formData.files.length})
            </p>

            {formData.files.map((file, index) => (
              <p key={`${file.name}-${index}`} className="text-sm">
                {file.name}
              </p>
            ))}
          </div>
        )}
        <button
          type="submit"
          className="bg-(--color-accent) py-3 rounded-md text-(--color-text) uppercase mt-4 border border-transparent hover:bg-transparent active:bg-transparent  hover:border-(--color-accent) active:border-(--color-accent) active:scale-95 transition-colors duration-300"
        >
          {loading ? "Creando MediaSet" : "Crear"}
          {error && <p>{error}</p>}
        </button>
      </form>
      <Link to={"/adash"} className="flex flex-row gap-2 justify-center py-3">
        <svg
          className="w-7 h-7 text-gray-400"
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

        <p className="text-gray-400 text-xl">Panel de gestión</p>
      </Link>
    </section>
  );
};
