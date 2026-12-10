import { Link } from "react-router-dom";
import { useEffect } from "react";
import { testApi } from "../services/testApi";

export const Home = () => {
  useEffect(() => {
    testApi();
  }, []);
  return (
    <>
      <header className="bg-(--color-background) py-4 text-gray-400 flex flex-row justify-between px-10 items-center">
        <p className="text-(--color-accent) uppercase tracking-widest text-3xl font-(family-name:--font-display) ">
          traça
        </p>
        <Link
          to="/login"
          className=" text-(--color-text-muted) hover:text-(--color-text) transition-all duration-300 "
        >
          Login
        </Link>
      </header>
      <main className="bg-(--color-background) min-h-screen py-10 px-10 flex flex-col items-start gap-6">
        <h1 className="text-(--color-text) font-(family-name:--font-display) text-5xl uppercase tracking-wide pt-4 pb-6 font-medium leading-none">
          Tus fotografías, listas para{" "}
          <span className="text-(--color-accent)">compartir</span>
        </h1>
        <div className="flex flex-col gap-6 px-5">
          <p className="text-(--color-text-muted)  text-xl">
            Organiza las fotografías de tus tatuajes en{" "}
            <span className=" text-(--color-accent) ">colecciones</span>.
          </p>

          <p className="text-(--color-text) text-xl  tracking-wide ">
            Tú tatúas,
            <br /> el manager se encarga del resto.
          </p>
        </div>

        <div className=" flex flex-row gap-6 self-center pt-10">
          <Link
            to="/register"
            className="px-7 py-2 text-(--color-text) text-[1.2rem] uppercase rounded-2xl bg-(--color-accent) border border-transparent hover:bg-transparent active:bg-transparent   hover:border-(--color-accent) active:border-(--color-accent) active:scale-95 transition-colors duration-300 "
          >
            Registro
          </Link>
          <Link
            to="/login"
            className="px-7 py-2 text-(--color-text) text-[1.2rem] uppercase rounded-2xl border border-(--color-text) hover:text-black active:text-black hover:bg-(--color-text-muted) active:bg-(--color-text-muted) active:scale-95 transition-colors duration-300"
          >
            Login
          </Link>
        </div>
      </main>
    </>
  );
};
