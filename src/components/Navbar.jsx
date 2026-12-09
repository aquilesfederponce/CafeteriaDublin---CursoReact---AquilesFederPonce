import { useState } from "react";
import CartWidget from "./CartWidget";
import logo from "../assets/logo cafe Dublin.png";
import { useAuth } from "../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Navbar() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const [menuAbierto, setMenuAbierto] = useState(false);

  async function handleCerrarSesion() {
    try {
      await cerrarSesion();
      toast.success("Cerraste sesión correctamente");
      setMenuAbierto(false);
      navigate("/");
    } catch {
      toast.error("No se pudo cerrar la sesión");
    }
  }

  const claseLink = ({ isActive }) =>
    `font-medium transition-colors duration-200 hover:text-[#D97F30] ${
      isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
    }`;

  return (
    <div className="sticky top-0 z-50 border-b border-[#D97F30]/30 bg-[#080A14] text-[#F5E6D3] shadow-lg">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10 lg:py-4">
        {/* Logo */}
        <img
          className="h-14 w-auto object-contain lg:h-20"
          src={logo}
          alt="Logo Cafetería Dublin"
        />

        {/* Navegación escritorio */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex flex-nowrap items-center gap-6 whitespace-nowrap">
            <li>
              <NavLink to="/" end className={claseLink}>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink to="/category/cafe-en-grano" className={claseLink}>
                Café en grano
              </NavLink>
            </li>
            <li>
              <NavLink to="/category/panaderia" className={claseLink}>
                Panadería
              </NavLink>
            </li>
            <li>
              <NavLink to="/category/pasteleria" className={claseLink}>
                Pastelería
              </NavLink>
            </li>
            <li>
              <NavLink to="/category/catalogo-de-bebidas" className={claseLink}>
                Catálogo de bebidas
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Acciones escritorio */}
        <div className="hidden items-center gap-5 lg:flex">
          {usuario ? (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[#D97F30]">
                {usuario.photoURL ? (
                  <img
                    src={usuario.photoURL}
                    alt="Foto de perfil"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#D97F30] text-lg font-bold text-[#010326]">
                    {usuario.email?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <button
                onClick={handleCerrarSesion}
                className="rounded-lg border border-[#D97F30] px-3 py-2 text-sm font-medium text-[#D97F30] transition-colors hover:bg-[#D97F30] hover:text-[#010326]"
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className="rounded-lg bg-[#D97F30] px-4 py-2 text-sm font-semibold text-[#010326] transition-colors hover:bg-[#F5A04D]"
            >
              Iniciar sesión
            </NavLink>
          )}

          <NavLink to="/cart">
            <CartWidget />
          </NavLink>
        </div>

        {/* Acciones móvil */}
        <div className="flex items-center gap-4 lg:hidden">
          <NavLink to="/cart">
            <CartWidget />
          </NavLink>

          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            className="text-3xl text-[#D97F30] transition-colors hover:text-[#F5A04D]"
          >
            {menuAbierto ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {menuAbierto && (
        <nav className="border-t border-[#D97F30]/30 bg-[#080A14] px-6 py-5 lg:hidden">
          <ul className="flex flex-col gap-5">
            <li>
              <NavLink
                to="/"
                end
                onClick={() => setMenuAbierto(false)}
                className={claseLink}
              >
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/cafe-en-grano"
                onClick={() => setMenuAbierto(false)}
                className={claseLink}
              >
                Café en grano
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/panaderia"
                onClick={() => setMenuAbierto(false)}
                className={claseLink}
              >
                Panadería
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/pasteleria"
                onClick={() => setMenuAbierto(false)}
                className={claseLink}
              >
                Pastelería
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/catalogo-de-bebidas"
                onClick={() => setMenuAbierto(false)}
                className={claseLink}
              >
                Catálogo de bebidas
              </NavLink>
            </li>
          </ul>

          <div className="mt-6 border-t border-[#D97F30]/30 pt-5">
            {usuario ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[#D97F30]">
                    {usuario.photoURL ? (
                      <img
                        src={usuario.photoURL}
                        alt="Foto de perfil"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#D97F30] text-lg font-bold text-[#010326]">
                        {usuario.email?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <span className="text-sm">Mi cuenta</span>
                </div>

                <button
                  onClick={handleCerrarSesion}
                  className="rounded-lg border border-[#D97F30] px-3 py-2 text-sm font-medium text-[#D97F30] transition-colors hover:bg-[#D97F30] hover:text-[#010326]"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMenuAbierto(false)}
                className="inline-block rounded-lg bg-[#D97F30] px-4 py-2 text-sm font-semibold text-[#010326] transition-colors hover:bg-[#F5A04D]"
              >
                Iniciar sesión
              </NavLink>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}

export default Navbar;
