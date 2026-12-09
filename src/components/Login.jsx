import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";
import Loader from "./Loader";

function Login() {
  const { iniciarSesion, registrar, iniciarSesionGoogle, usuario, cargando } =
    useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modoRegistro, setModoRegistro] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.desde || "/";

  useEffect(() => {
    if (!cargando && usuario) {
      navigate(destino, { replace: true });
    }
  }, [usuario, cargando, navigate, destino]);

  function mostrarError(error) {
    switch (error.code) {
      case "auth/email-already-in-use":
        toast.error("Este correo electrónico ya está registrado.");
        break;
      case "auth/invalid-email":
        toast.error("El correo electrónico no es válido.");
        break;
      case "auth/weak-password":
        toast.error("La contraseña debe tener al menos 6 caracteres.");
        break;
      case "auth/invalid-credential":
        toast.error("El correo o la contraseña son incorrectos.");
        break;
      case "auth/user-not-found":
        toast.error("No existe una cuenta con ese correo.");
        break;
      case "auth/wrong-password":
        toast.error("La contraseña es incorrecta.");
        break;
      case "auth/too-many-requests":
        toast.error("Demasiados intentos. Probá más tarde.");
        break;
      case "auth/network-request-failed":
        toast.error("Problemas de conexión. Intentá nuevamente.");
        break;
      case "auth/popup-closed-by-user":
        toast.error("Cerraste la ventana de inicio de sesión.");
        break;
      case "auth/popup-blocked":
        toast.error("El navegador bloqueó la ventana emergente.");
        break;
      default:
        toast.error("Ocurrió un error inesperado. Intentá nuevamente.");
        break;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (modoRegistro) {
        await registrar(email, password);
        toast.success("Tu cuenta fue creada exitosamente");
      } else {
        await iniciarSesion(email, password);
        toast.success("¡Bienvenido a Cafetería Dublin!");
      }

      navigate(destino, { replace: true });
    } catch (error) {
      mostrarError(error);
    }
  }

  async function handleGoogleLogin() {
    try {
      await iniciarSesionGoogle();
      toast.success("¡Bienvenido a Cafetería Dublin!");
      navigate(destino, { replace: true });
    } catch (error) {
      mostrarError(error);
    }
  }

  if (cargando) {
    return <Loader />;
  }

  return (
    <main className="min-h-screen bg-[#010326] flex flex-col items-center justify-center px-4 py-5">
      <div className="mb-4 text-center">
        <h1 className="text-4xl font-bold tracking-wide text-[#F5E6D3]">
          Cafetería <span className="text-[#D97F30]">Dublín</span>
        </h1>
        <p className="mt-2 text-sm tracking-widest text-[#F5E6D3]/70">
          EL PLACER DEL BUEN CAFÉ
        </p>
      </div>

      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#17192D] p-5 shadow-2xl sm:p-7">
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold text-[#F5E6D3]">
            {modoRegistro ? "Crear cuenta" : "¡Bienvenido!"}
          </h2>

          <p className="mt-1 text-sm text-[#F5E6D3]/60">
            {modoRegistro
              ? "Registrate para disfrutar de nuestros productos"
              : "Ingresá a tu cuenta para continuar"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-[#F5E6D3]"
            >
              Correo electrónico
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              placeholder="tu@email.com"
              required
              className="w-full rounded-lg border border-white/10 bg-[#222438] px-4 py-2.5 text-[#F5E6D3] outline-none transition-all placeholder:text-[#F5E6D3]/30 focus:border-[#D97F30] focus:ring-2 focus:ring-[#D97F30]/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-[#F5E6D3]"
            >
              Contraseña
            </label>

            <input
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              id="password"
              placeholder="Ingresá tu contraseña"
              required
              className="w-full rounded-lg border border-white/10 bg-[#222438] px-4 py-2.5 text-[#F5E6D3] outline-none transition-all placeholder:text-[#F5E6D3]/30 focus:border-[#D97F30] focus:ring-2 focus:ring-[#D97F30]/20"
            />
          </div>

          <button
            type="submit"
            className="mt-1 w-full rounded-lg bg-[#D97F30] px-5 py-2.5 font-bold text-[#010326] transition-all duration-200 hover:bg-[#F5A04D] hover:shadow-lg hover:shadow-[#D97F30]/20 active:scale-[0.98]"
          >
            {modoRegistro ? "Crear mi cuenta" : "Iniciar sesión"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10"></div>
          <span className="text-xs text-[#F5E6D3]/40">O CONTINUÁ CON</span>
          <div className="h-px flex-1 bg-white/10"></div>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-white/15 bg-[#222438] px-5 py-2.5 font-medium text-[#F5E6D3] transition-all duration-200 hover:border-[#D97F30] hover:bg-[#2B2D43] active:scale-[0.98]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="h-5 w-5"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.95 46.98 31.72 46.98 24.55Z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.9.94 7.59 2.56 10.78l7.97-6.19Z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.9 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
            />
          </svg>
          Continuar con Google
        </button>

        <div className="mt-5 border-t border-white/10 pt-4 text-center">
          <p className="text-sm text-[#F5E6D3]/60">
            {modoRegistro
              ? "¿Ya tenés una cuenta?"
              : "¿Todavía no tenés cuenta?"}
          </p>

          <button
            type="button"
            onClick={() => {
              setModoRegistro(!modoRegistro);
              setEmail("");
              setPassword("");
            }}
            className="mt-1 font-semibold text-[#D97F30] transition-colors hover:text-[#F5A04D]"
          >
            {modoRegistro ? "Iniciá sesión" : "Registrate gratis"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Login;
