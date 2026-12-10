import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import type { MediaSetDetail } from "../types";
import { getMediaByID, deleteMedia } from "../services/mediaSetService";

export const ArtistSetView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mediaSet, setMediaSet] = useState<MediaSetDetail>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);
  useEffect(() => {
    const fetchMediaSet = async () => {
      setLoading(true);
      setError(null);
      if (!id) {
        setError("Id no encontrado");
        setLoading(false);
        return;
      }
      try {
        const mediaSet = await getMediaByID(id);
        setMediaSet(mediaSet);
      } catch {
        setError("Error al cargar el conjunto");
      } finally {
        setLoading(false);
      }
    };
    fetchMediaSet();
  }, [id]);

  const formattedDate = mediaSet
    ? new Date(mediaSet.createdAt).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

  const deleteMediaSet = async () => {
    setError(null);
    setDeleting(true);
    if (!id) {
      setError("Id no encontrado");
      setDeleting(false);
      return;
    }
    try {
      await deleteMedia(id);
      navigate("/adash");
    } catch {
      setError("Error en la eliminacion del conjunto");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      {loading && <p>Procesando la petición</p>}
      {error && <p>{error}</p>}

      {!loading && !error && mediaSet && (
        <section className="bg-(--color-background) min-h-screen py-10 px-10 flex flex-col gap-3">
          <p className="text-(--color-text-muted) uppercase text-xl">
            Panel de colección
          </p>
          <h2 className="text-(--color-accent) text-5xl uppercase py-4 tracking-wide font-(family-name:--font-display) font-medium">
            {mediaSet?.name}
          </h2>
          <p className="text-(--color-text-muted) text-lg">
            Creado el {formattedDate}
          </p>
          {mediaSet.description && (
            <p className="text-(--color-text) text-lg pt-6">
              {mediaSet?.description}
            </p>
          )}
          <section className="py-6">
            <p className="text-(--color-text) text-2xl font-semibold">
              Fotografías
            </p>
            <ul className="text-(--color-text) text-lg font-bold grid grid-cols-1 gap-4 py-8 ">
              {mediaSet.files.map((file) => (
                <li key={file.publicId}>
                  <div className="w-full aspect-square rounded-lg ">
                    <img
                      src={file.url}
                      alt="fotografia del conjunto"
                      className="w-full aspect-square object-contain"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <Link
            to={`/aupdate/${id}`}
            className="w-full  text-center border border-(--color-text-muted) rounded-lg py-5 px-10 mb-3 hover:bg-(--color-text-muted) group transition-colors duration-300"
          >
            <p className="text-(--color-text-muted) text-xl font-bold group-hover:text-black active:text-black">
              Modificar conjunto
            </p>
          </Link>

          <button
            className="flex flex-col gap-3 bg-transparent  w-full border border-red-500 rounded-lg py-5 px-10 items-center justify-center hover:bg-red-500 active:bg-red-500 group transition-colors duration-300"
            onClick={deleteMediaSet}
            disabled={deleting}
          >
            <div className="flex flex-row gap-2">
              <svg
                className="w-6 h-6 text-red-500 group-hover:text-(--color-text) group-active:text-(--color-text)"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z"
                  clipRule="evenodd"
                />
              </svg>

              <p className="text-red-500 text-xl font-bold group-hover:text-(--color-text) group-active:text-(--color-text)">
                {deleting ? "Eliminando conjunto" : "Eliminar conjunto"}
              </p>
            </div>
          </button>
          <Link
            to={"/adash"}
            className="flex flex-row gap-2 justify-center py-8"
          >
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

            <p className="text-(--color-text-muted) text-xl">
              Panel de gestión
            </p>
          </Link>
        </section>
      )}
    </>
  );
};
