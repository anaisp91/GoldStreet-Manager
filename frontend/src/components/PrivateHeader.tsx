import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export const PrivateHeader = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("Contexto no disponible");
  }

  const { logout } = context;

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-(--color-background) py-6 text-(--color-text-muted) flex flex-row justify-between px-10 items-center relative">
        <p className="text-(--color-accent) font-(family-name:--font-display) uppercase tracking-widest text-3xl">
          traça
        </p>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
        >
          <svg
            className="w-6 h-6 text-(--color-text-muted) hover:text-(--color-accent) action:text-(--color-accent)"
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
              strokeWidth="2"
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>
        {isMenuOpen && (
          <div className="absolute top-full  bg-(--color-accent)/90 text-(--color-text) inset-x-0 py-6 uppercase ">
            <nav>
              <ul className="flex flex-col items-end pr-10">
                <li className="text-lg pb-3">
                  <Link to="/mdash" onClick={() => setIsMenuOpen(false)}>
                    Perfil
                  </Link>
                </li>
                <li className="text-lg">
                  <button
                    className="uppercase"
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
