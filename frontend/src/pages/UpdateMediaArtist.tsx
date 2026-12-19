import { useEffect, useState } from "react";
import {
  getMediaByID,
  updateMediaSetArtist,
} from "../services/mediaSetService";
import { useParams, useNavigate } from "react-router-dom";
import type { UpdateMediaSetArtist, MediaSetDetail } from "../types/mediaSet";
import { BackButton } from "../components";

export const UpdateMediaArtist = () => {
  const { id } = useParams();
  const [mediaSet, setMediaSet] = useState<MediaSetDetail>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [updating, setUpdating] = useState<boolean>(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState<UpdateMediaSetArtist>({
    name: "",
    description: "",
  });

  useEffect(() => {
    const fetchMedia = async () => {
      setError(null);
      setLoading(true);
      if (!id) {
        setError("Id no encontrado");
        setLoading(false);
        return;
      }
      try {
        const media = await getMediaByID(id);
        setMediaSet(media);
        setFormData({ name: media.name, description: media.description ?? "" });
      } catch {
        setError("Error al cargar el conjunto");
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, [id]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setUpdating(true);
    if (!id) {
      setError("Id no encontrado");
      setUpdating(false);
      return;
    }
    try {
      await updateMediaSetArtist(id, formData);
      navigate(`/aset/${id}`);
    } catch {
      setError("Error al actualizar el conjunto");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <>
      {error && <p>{error}</p>}
      {loading ? (
        <p>Cargando conjunto</p>
      ) : (
        <section className="bg-(--color-background) min-h-screen py-10 px-10 flex flex-col gap-3">
          <p className="text-g(--color-text-muted) uppercase text-lg">
            Panel de edición
          </p>
          <h2 className="text-(--color-accent) text-5xl uppercase pt-5 tracking-wide font-(family-name:--font-display) font-medium">
            {mediaSet?.name}
          </h2>
          <form
            className="w-full max-w-sm px-4 flex flex-col gap-5 my-8 text-(--color-text-muted)"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-2 ">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent)"
              />
            </div>
            <div className="flex flex-col gap-2 ">
              <label htmlFor="description">Descripción</label>
              <textarea
                id="description"
                value={formData.description}
                rows={7}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full border border-(--color-border) bg-(--color-surface) rounded-md px-4 py-3 text-(--color-text) focus:outline-none focus:border-(--color-accent) "
              ></textarea>
            </div>
            <button
              className="text-(--color-text-muted) text-xl font-mdium border border-(--color-text-muted) py-3 mt-4 rounded-lg hover:bg-(--color-accent) hover:border-(--color-accent) hover:text-(--color-text) transition-colors duration-300"
              type="submit"
              disabled={updating}
            >
              {updating ? "Guardando cambios..." : "Modificar"}
            </button>
          </form>
          <div className="w-full flex items-start px-10">
            <BackButton to={`/aset/${id}`} />
          </div>
        </section>
      )}
    </>
  );
};
