import { NavLink } from "react-router-dom";

function NotFound({
  titulo = "Lo sentimos, no pudimos encontrar la página que buscás",
  mensaje = "",
}) {
  return (
    <section className="flex min-h-[calc(100vh-112px)] flex-col items-center justify-center bg-[#010326] px-4 py-10 text-center text-[#F5E6D3]">
      <h2 className="text-xl font-medium">{titulo}</h2>

      {mensaje && <p className="mt-3 max-w-lg text-[#F5E6D3]/80">{mensaje}</p>}

      <NavLink
        className="mt-6 inline-block rounded-lg bg-[#D97F30] px-4 py-2 text-center font-medium text-white transition hover:bg-[#c46e28]"
        to="/"
      >
        Volver al Inicio
      </NavLink>
    </section>
  );
}

export default NotFound;
