import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { MediaSetDetail } from "../types";
import { getMediaByID } from "../services/mediaSetService";
export const ManagerSetView = () => {
  const { id } = useParams();
  const [mediaSet, setMediaSet] = useState<MediaSetDetail>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMediaSet = async () => {
      setMediaSet(undefined);
      setError(null);
      setLoading(true);
      if (!id) {
        setError("Id no disponible");
        setLoading(false);
        return;
      }
      try {
        const media = await getMediaByID(id);
        setMediaSet(media);
      } catch {
        setError("Error al cargar el conjunto");
      } finally {
        setLoading(false);
      }
    };
    fetchMediaSet();
  }, [id]);

  const handleDownload = async (url: string, publicId: string) => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Error al recuperar la imagen");
      }

      const blob = await response.blob();

      const imageName = `${publicId.split("/").pop()}.jpg`;

      const imageFile = new File([blob], imageName, {
        type: blob.type,
      });

      if (navigator.canShare?.({ files: [imageFile] })) {
        await navigator.share({
          files: [imageFile],
          title: "Fotografía de Traça",
        });
      } else {
        console.log("El dispositivo no permite compartir archivos");
      }
    } catch (error) {
      console.error("Error al recuperar la imagen:", error);
    }
  };

  const fomatedDate = mediaSet?.createdAt
    ? new Date(mediaSet.createdAt).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

  return (
    <>
      {loading && (
        <p className="text-center text-(--color-text)">Cargando conjunto</p>
      )}
      {error && <p className="text-center text-(--color-text)">{error}</p>}
      {!loading && !error && mediaSet && (
        <>
          <section className="bg-(--color-background) min-h-screen py-10 px-10 flex flex-col gap-3">
            <p className="text-(--color-text-muted) uppercase text-lg">
              Panel de colección
            </p>
            <h2 className="text-(--color-text) text-5xl font-(family-name:--font-display) uppercase tracking-wide font-medium pt-4 pb-2">
              Colección <br />
              <span className="text-(--color-accent)">{mediaSet.name}</span>
            </h2>
            <p className="text-(--color-text-muted) text-xl pb-5">
              Creado el {fomatedDate}
            </p>
            {mediaSet.description && (
              <div className="bg-(--color-surface) border border-(--color-border) rounded-lg py-5 px-4 flex flex-col gap-3 mb-5">
                <p className="text-(--color-text-muted) text-lg w-full">
                  {mediaSet.description}
                </p>
              </div>
            )}

            <section className="py-4">
              <p className="text-(--color-text) text-2xl font-medium uppercase">
                Fotografías
              </p>
              <ul className="text-(--color-text) text-lg font-bold grid grid-cols-1 gap-4 py-8 ">
                {mediaSet.files.map((file) => (
                  <li
                    className="flex flex-col gap-2 border border-(--color-border) rounded-lg p-4"
                    key={file.publicId}
                  >
                    <div className="w-full aspect-square rounded-lg  ">
                      <img
                        src={file.url}
                        alt={`fotografía del conjunto ${mediaSet.name}`}
                        className="w-full aspect-square object-contain"
                      />
                    </div>
                    <button
                      onClick={() => handleDownload(file.url, file.publicId)}
                      className="w-full bg-(--color-accent) py-3 mt-3 rounded-lg"
                    >
                      Probar descarga
                    </button>
                  </li>
                ))}
              </ul>
            </section>
            <Link
              to={`/artistView/${mediaSet.artistId}`}
              className="flex flex-row gap-2 justify-center py-2"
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

              <p className="text-(--color-text-muted) text-lg">
                Panel de artista
              </p>
            </Link>
          </section>
        </>
      )}
    </>
  );
};
