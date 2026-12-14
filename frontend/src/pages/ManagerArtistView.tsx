import { useEffect, useState } from "react";
import { MediaSet, SetsSummary } from "../components";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { Artist, MediaSetManagerSummary } from "../types";
import { getArtistById, deleteArtist } from "../services/artistService";
import { getMediaByArtist } from "../services/mediaSetService";

export const ManagerArtistView = () => {
  const { artistId } = useParams();
  const navigate = useNavigate();
  const [artist, setArtist] = useState<Artist | null>(null);
  const [loadingArtist, setLoadingArtist] = useState<boolean>(false);
  const [errorArtist, setErrorArtist] = useState<string | null>(null);
  const [mediaSets, setMediaSets] = useState<MediaSetManagerSummary[]>();
  const [loadingMedia, setLoadingMedia] = useState<boolean>(true);
  const [errorMedia, setErrorMedia] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [errorDeleting, setErrorDeleting] = useState<string | null>(null);

  useEffect(() => {
    const getArtist = async () => {
      setLoadingArtist(true);
      setArtist(null);
      if (!artistId) {
        setErrorArtist("Artista no encontrado");
        setLoadingArtist(false);
        return;
      }
      setErrorArtist(null);
      try {
        const artist = await getArtistById(artistId);
        if (!artist) {
          setErrorArtist("Artista no encontrado");
          return;
        }
        setArtist(artist);
      } catch {
        setErrorArtist("Error en la carga del artista");
      } finally {
        setLoadingArtist(false);
      }
    };

    getArtist();
  }, [artistId]);

  useEffect(() => {
    const fetchMediaByArtist = async () => {
      setLoadingMedia(true);
      setErrorMedia(null);
      if (!artistId) {
        setErrorMedia("Artista no disponible");
        setLoadingMedia(false);
        return;
      }
      try {
        const media = await getMediaByArtist(artistId);
        setMediaSets(media);
      } catch {
        setErrorMedia("Error al cargar los conjuntos");
      } finally {
        setLoadingMedia(false);
      }
    };
    fetchMediaByArtist();
  }, [artistId]);

  const handleDelete = async () => {
    if (!artistId) {
      setErrorDeleting("Artista no disponible");
      return;
    }
    setDeleting(true);
    setErrorDeleting(null);

    try {
      const confirmed = window.confirm(
        "¿Seguro que quieres eliminar este artista? Esta acción no se puede deshacer.",
      );

      if (!confirmed) return;
      await deleteArtist(artistId);
      navigate("/mdash");
    } catch {
      setErrorDeleting("Error en la eliminación del artista");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="bg-(--color-background) min-h-screen py-10 px-10 flex flex-col gap-3">
      {loadingArtist && (
        <p className="text-(--color-text) text-lg text-center">
          Cargando Artista
        </p>
      )}
      {errorArtist && (
        <p className="text-(--color-text) text-lg text-center">{errorArtist}</p>
      )}
      <p className="text-(--color-text-muted) text-xl uppercase">
        Panel de artista
      </p>
      <div className="flex flex-row gap-5 px-2 my-3 items-center">
        <svg
          className="w-12 h-12 text-(--color-accent)"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fillRule="evenodd"
            d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 9a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1a4 4 0 0 0-4-4h-4Z"
            clipRule="evenodd"
          />
        </svg>

        <div>
          {!loadingArtist && !errorArtist && artist && (
            <h2 className="text-(--color-accent) text-5xl uppercase font-(family-name:--font-display) py-5">
              {artist.name}
            </h2>
          )}
        </div>
      </div>
      <Link
        to={`/updateartist/${artistId}`}
        state={{ artist }}
        className="flex flex-row gap-2 justify-center bg-(--color-accent) border  border-(--color-accent) py-3 rounded-lg hover:bg-transparent transition-colors duration-300"
      >
        <p className="text-(--color-text) text-xl ">Actualizar Artista</p>
      </Link>
      <SetsSummary
        title="Colecciones disponibles"
        total={mediaSets?.length ?? 0}
      />

      <section className="py-7">
        {errorMedia && <p>{errorMedia}</p>}

        {loadingMedia && <p>Cargando colecciones</p>}
        {!loadingMedia && !errorMedia && mediaSets && (
          <>
            <p className="text-(--color-text) text-xl font-medium uppercase pb-4">
              Sus colecciones
            </p>
            <ul className="pb-10">
              {mediaSets.map((media) => (
                <MediaSet
                  key={media.id}
                  to={`/mset/${media.id}`}
                  id={media.id}
                  name={media.name}
                  createdAt={media.createdAt}
                  photoTotal={media.photoTotal}
                />
              ))}
            </ul>
          </>
        )}
      </section>
      <div className="flex justify-between items-center">
        <Link to={"/mdash"} className="flex flex-row gap-2 justify-center py-2">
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
          <p className="text-(--color-text-muted) text-lg">Panel de gestión</p>
        </Link>
        <button
          className="text-red-400 text-lg py-7"
          type="button"
          disabled={deleting}
          onClick={handleDelete}
        >
          Eliminar artista
        </button>
      </div>

      {errorDeleting && (
        <p className="text-center bg-red-500 rounded-lg">{errorDeleting}</p>
      )}
    </section>
  );
};
