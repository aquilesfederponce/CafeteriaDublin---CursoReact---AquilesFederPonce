import { NavLink } from "react-router-dom";
import logo from "../assets/logo cafe Dublin.png";

function Footer() {
  return (
    <footer className="border-t border-[#D97F30]/30 bg-[#080A14] px-4 py-8 text-[#F5E6D3] sm:px-8">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center justify-items-center gap-8 py-8 sm:grid-cols-2 sm:gap-12 sm:py-12">
        <img
          className="h-24 w-auto object-contain sm:h-32"
          src={logo}
          alt="Logo Cafetería Dublin"
        />

        <nav className="flex w-full justify-center">
          <ul className="flex flex-col items-center gap-3">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
              >
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/cafe-en-grano"
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
              >
                Café en grano
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/panaderia"
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
              >
                Panadería
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/pasteleria"
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
              >
                Pastelería
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/category/catalogo-de-bebidas"
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 hover:text-[#D97F30] ${
                    isActive ? "text-[#D97F30]" : "text-[#F5E6D3]"
                  }`
                }
              >
                Catálogo de bebidas
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
