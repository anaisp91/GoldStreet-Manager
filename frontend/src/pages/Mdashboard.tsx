import { useContext, useEffect, useState } from "react";
import { ArtistCard } from "../components";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { getArtists } from "../services/artistService";
import type { Artist } from "../types";
import { deleteMe } from "../services/authService";

export const Mdashboard = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("Contexto no disponible");
  }

  const { user, logout } = context;

  const navigate = useNavigate();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [errorDeleting, setErrorDeleting] = useState<string | null>(null);

  const getManagerArtists = async () => {
    setLoading(true);
    setError(null);

    try {
      const artists = await getArtists();
      setArtists(artists);
    } catch {
      setError("Error al obtener los artistas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchArtists = async () => {
      await getManagerArtists();
    };
    fetchArtists();
  }, [user]);

  const handleDelete = async () => {
    setDeleting(true);
    setErrorDeleting(null);
    try {
      const confirmed = window.confirm(
        "¿Seguro que quieres eliminar tu cuenta? También se eliminarán tus artistas, colecciones y fotografías. Esta acción no se puede deshacer.",
      );

      if (!confirmed) return;
      await deleteMe();
      logout();
      navigate("/login");
    } catch {
      setErrorDeleting("Error en la eliminación de la cuenta");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="bg-(--color-background) flex flex-col gap-3 min-h-screen py-10 px-10">
      {loading && (
        <p className="text-center text-(--color-texts">Cargando artistas</p>
      )}
      {error && <p className="text-center text-(--color-text">{error}</p>}
      <p className="text-(--color-text-muted) text-xl uppercase">
        Panel de gestión
      </p>
      <p className="text-(--color-text) text-2xl pt-5">
        Hola, <span className="text-(--color-accent)">{user?.name}</span>
      </p>
      <h2 className="text-(--color-text) text-6xl font-(family-name:--font-display) uppercase font-medium tracking-wide pb-5">
        Tu Equipo
      </h2>

      <Link
        to="/add"
        className="text-center bg-(--color-accent) py-3 rounded-md text-(--color-text) text-xl uppercase mt-2"
      >
        Añadir Artista
      </Link>

      <h3 className="text-(--color-text) text-2xl p-4 mt-3 tracking-wide uppercase">
        Artistas
      </h3>
      {!loading && !error && artists.length === 0 && (
        <p className="text-(--color-text-muted) text-lg text-center py-4">
          Aún no tienes artistas registrados
        </p>
      )}

      <ul>
        {!loading &&
          !error &&
          artists.length > 0 &&
          artists.map((artist) => (
            <ArtistCard key={artist.id} name={artist.name} id={artist.id} />
          ))}
      </ul>
      <div className="flex  justify-between px-5 py-15">
        <Link to={"/update"}>
          <p className=" py-8 hover:text-(--color-text-muted)">
            Actualizar cuenta
          </p>
        </Link>
        <button type="button" onClick={handleDelete} disabled={deleting}>
          <p className="py-8 text-(--color-text) hover:text-red-500 action:text-red-500 transition-colors duration-300">
            Eliminar cuenta
          </p>
        </button>
        {errorDeleting && (
          <p className="bg-red-500 text-center rounded-lg">{errorDeleting}</p>
        )}
      </div>
    </section>
  );
};
