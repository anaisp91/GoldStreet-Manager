import { Link } from "react-router-dom";
import { MediaSet, SetsSummary } from "../components";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import type { MediaSetSummary } from "../types";
import { getAllMediaSets } from "../services/mediaSetService";

export const ArtistDashboard = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("Context no disponible");
  }

  const { user } = context;

  const [mediaSets, setMediaSets] = useState<MediaSetSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getMediaSets = async () => {
      setError(null);
      setLoading(true);

      try {
        const medias = await getAllMediaSets();
        setMediaSets(medias);
      } catch {
        setError("Error al cargar los conjuntos");
      } finally {
        setLoading(false);
      }
    };

    getMediaSets();
  }, [user]);

  return (
    <section className="bg-(--color-background) min-h-screen flex flex-col gap-3 py-10 px-10">
      <p className="text-(--color-text-muted) text-xl uppercase">
        Panel de gestión
      </p>
      <h2 className="text-(--color-text) font-(family-name:--font-display) uppercase text-5xl tracking-wide font-medium p-1">
        Hola, <span className="text-(--color-accent)">{user?.name}</span>
      </h2>
      <p className=" text-(--color-text-muted) text-lg">
        Organiza tus colecciones y compartelas.
      </p>
      {loading && <p>Cargando colecciones</p>}
      {error && <p className="text-center">{error}</p>}
      {!loading && !error && mediaSets?.length === 0 && (
        <p className="text-center text-(--color-text)">
          Crea tu primera colección
        </p>
      )}
      {!loading && !error && mediaSets && mediaSets.length > 0 && (
        <SetsSummary total={mediaSets.length} title="Tus colecciones" />
      )}

      <Link
        to={"/create"}
        className="bg-(--color-accent) w-full max-w-sm py-3 text-center text-(--color-text) rounded-md text-xl mt-2 border border-(--color-accent) hover:bg-transparent transition-colors duration-300"
      >
        Crear colección
      </Link>
      <section className="py-7">
        <p className="text-(--color-text) text-xl font-bold tracking-wide">
          Mis conjuntos
        </p>
        <div>
          <ul>
            {mediaSets?.map((item) => (
              <MediaSet
                to={`/aset/${item.id}`}
                key={item.id}
                name={item.name}
                id={item.id}
                createdAt={item.createdAt}
                photoTotal={item.photoTotal}
              />
            ))}
          </ul>
        </div>
      </section>
    </section>
  );
};
