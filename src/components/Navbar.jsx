import CartWidget from "./CartWidget";
import logo from "../assets/logo cafe Dublin.png";
import { useAuth } from "../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Navbar() {
  const { usuario, cerrarSesion } = useAuth();
  console.log("Foto:", usuario?.photoURL);
  console.log("Correo:", usuario?.email);
  const navigate = useNavigate();

  async function handleCerrarSesion() {
    try {
      await cerrarSesion();
      toast.success("Cerraste sesión correctamente");
      navigate("/");
    } catch {
      toast.error("No se pudo cerrar la sesión");
    }
  }
  return (
    <div className="sticky top-0 z-50 bg-[#080A14] text-[#F5E6D3] shadow-lg border-b border-[#D97F30]/30">
      <div className="relative mx-auto flex w-full max-w-7xl translate-x-3 items-center justify-between px-10 py-4">
        <img
          className="h-20 w-auto object-contain"
          src={logo}
          alt="Logo Cafetería Dublin"
        />
        <nav className="absolute left-1/2 -translate-x-1/2">
          <ul className="flex flex-nowrap items-center gap-6 whitespace-nowrap">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `text-l font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
              >
                Inicio
              </NavLink>
            </li>
            <li className="navbar__li">
              <NavLink
                className={({ isActive }) =>
                  `text-l font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
                to="/category/cafe-en-grano"
              >
                Café en grano
              </NavLink>
            </li>
            <li className="navbar__li">
              <NavLink
                className={({ isActive }) =>
                  `text-l font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
                to={"/category/panaderia"}
              >
                Panadería
              </NavLink>
            </li>
            <li className="navbar__li">
              <NavLink
                className={({ isActive }) =>
                  `text-l font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
                to="/category/pasteleria"
              >
                Pastelería
              </NavLink>
            </li>
            <li className="navbar__li">
              <NavLink
                className={({ isActive }) =>
                  `text-l font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
                to="/category/catalogo-de-bebidas"
              >
                Catálogo de bebidas
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-5">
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
      </div>
    </div>
  );
}

export default Navbar;
