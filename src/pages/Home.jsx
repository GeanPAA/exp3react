import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center p-8">

      <h1 className="text-6xl font-bold mb-4">
        Rick & Morty Universe
      </h1>

      <p className="text-lg max-w-xl mb-6">
        Aplicación desarrollada con React que consume la API pública de Rick & Morty para explorar personajes del universo.
      </p>

      <Link
        to="/entities"
        className="border px-6 py-3 rounded-lg"
      >
        Explore Characters
      </Link>

    </div>
  );
}