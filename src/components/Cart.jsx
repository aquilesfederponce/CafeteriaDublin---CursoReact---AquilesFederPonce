import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import Swal from "sweetalert2";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../config/config";
import Loader from "./Loader";

function Cart() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const { usuario } = useAuth();

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [datosEntrega, setDatosEntrega] = useState({
    nombre: "",
    telefono: "",
    direccion: "",
    ciudad: "",
    informacionAdicional: "",
  });
  const [procesando, setProcesando] = useState(false);

  async function finalizarCompra() {
    if (!usuario) {
      toast("Para finalizar tu compra, primero iniciá sesión.");
      navigate("/login", { state: { desde: "/cart" } });
      return;
    }

    if (cart.length === 0) {
      toast.error("Tu carrito está vacío.");
      return;
    }

    const nombre = datosEntrega.nombre.trim();
    const telefono = datosEntrega.telefono.trim();
    const direccion = datosEntrega.direccion.trim();
    const ciudad = datosEntrega.ciudad.trim();

    const telefonoNumeros = telefono.replace(/\D/g, "");

    if (
      nombre.split(/\s+/).length < 2 ||
      !telefono ||
      telefonoNumeros.length < 8 ||
      telefonoNumeros.length > 15 ||
      !direccion ||
      !ciudad
    ) {
      toast.error("Completá correctamente todos los datos obligatorios.");
      return;
    }

    const resultado = await Swal.fire({
      title: "¿Confirmás tu compra?",
      text: "Se registrará tu pedido y se vaciará el carrito.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Confirmar compra",
      cancelButtonText: "Seguir comprando",
      background: "#17192D",
      color: "#F5E6D3",
      confirmButtonColor: "#D97F30",
      cancelButtonColor: "#222438",
    });

    if (!resultado.isConfirmed) {
      return;
    }
    setProcesando(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const productosOrdenes = cart.map((item) => {
      const { name, price, quantity, id } = item;

      return {
        id: id,
        nombre: name,
        precioUnitario: price,
        cantidad: quantity,
      };
    });

    const orden = {
      usuario: {
        uid: usuario.uid,
        email: usuario.email,
      },
      datosEntrega: {
        nombre: nombre,
        telefono: telefono,
        direccion: direccion,
        ciudad: ciudad,
        informacionAdicional: datosEntrega.informacionAdicional.trim(),
      },
      productos: productosOrdenes,
      total: totalPrice(),
      fecha: serverTimestamp(),
    };

    try {
      const ordenCreada = await addDoc(collection(db, "orders"), orden);

      clearCart();

      await Swal.fire({
        title: "¡Compra realizada!",
        text: `Tu pedido se registró correctamente. ID: ${ordenCreada.id}`,
        icon: "success",
        confirmButtonText: "Aceptar",
        background: "#17192D",
        color: "#F5E6D3",
        confirmButtonColor: "#D97F30",
      }).then(() => {
        navigate("/");
      });
    } catch {
      toast.error("No se pudo registrar tu compra. Intentá nuevamente.");
    } finally {
      setProcesando(false);
    }
  }

  function confirmarVaciarCarrito() {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Se eliminarán todos los productos de tu carrito.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, vaciar carrito",
      cancelButtonText: "Cancelar",
      background: "#17192D",
      color: "#F5E6D3",
      confirmButtonColor: "#D97F30",
      cancelButtonColor: "#222438",
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        clearCart();

        Swal.fire({
          title: "¡Carrito vaciado!",
          text: "Se eliminaron todos los productos correctamente.",
          icon: "success",
          confirmButtonText: "Aceptar",
          background: "#17192D",
          color: "#F5E6D3",
          confirmButtonColor: "#D97F30",
          cancelButtonColor: "#222438",
        });
      }
    });
  }

  if (procesando) {
    return (
      <div className="flex min-h-[calc(100vh-112px)] items-center justify-center bg-[#010326]">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#010326] px-4 py-10 text-[#F5E6D3]">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-3xl font-bold">Tu carrito</h1>

        {cart.length === 0 ? (
          <div className="rounded-2xl bg-[#17192D] p-10 text-center">
            <h2 className="mb-4 text-2xl font-semibold">
              Tu carrito está vacío
            </h2>

            <p className="mb-6 text-[#F5E6D3]/70">
              ¡Todavía no agregaste ningún producto!
            </p>

            <NavLink
              to="/"
              className="inline-block rounded-lg bg-[#D97F30] px-6 py-3 font-semibold text-[#010326] transition hover:bg-[#F5A04D]"
            >
              Volver al catálogo
            </NavLink>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex flex-col gap-4 md:col-span-2">
              {cart.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {mostrarFormulario ? (
              <div className="rounded-2xl bg-[#17192D] p-6">
                <h2 className="mb-6 text-xl font-bold">Datos de entrega</h2>

                <div className="mb-5">
                  <label className="mb-2 block text-sm font-semibold text-[#F5E6D3]">
                    Nombre y apellido
                  </label>

                  <input
                    type="text"
                    value={datosEntrega.nombre}
                    onChange={(e) =>
                      setDatosEntrega({
                        ...datosEntrega,
                        nombre: e.target.value,
                      })
                    }
                    placeholder="Ingresá tu nombre completo"
                    className="w-full rounded-lg border border-[#35364A] bg-[#222438] px-4 py-3 text-[#F5E6D3] outline-none transition focus:border-[#D97F30]"
                  />
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-sm font-semibold text-[#F5E6D3]">
                    Teléfono
                  </label>

                  <input
                    type="tel"
                    value={datosEntrega.telefono}
                    onChange={(e) =>
                      setDatosEntrega({
                        ...datosEntrega,
                        telefono: e.target.value,
                      })
                    }
                    placeholder="Ej: 343 4567890"
                    className="w-full rounded-lg border border-[#35364A] bg-[#222438] px-4 py-3 text-[#F5E6D3] outline-none transition focus:border-[#D97F30]"
                  />
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-sm font-semibold text-[#F5E6D3]">
                    Dirección
                  </label>

                  <input
                    type="text"
                    value={datosEntrega.direccion}
                    onChange={(e) =>
                      setDatosEntrega({
                        ...datosEntrega,
                        direccion: e.target.value,
                      })
                    }
                    placeholder="Calle y número"
                    className="w-full rounded-lg border border-[#35364A] bg-[#222438] px-4 py-3 text-[#F5E6D3] outline-none transition focus:border-[#D97F30]"
                  />
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-sm font-semibold text-[#F5E6D3]">
                    Ciudad
                  </label>

                  <input
                    type="text"
                    value={datosEntrega.ciudad}
                    onChange={(e) =>
                      setDatosEntrega({
                        ...datosEntrega,
                        ciudad: e.target.value,
                      })
                    }
                    placeholder="Ingresá tu ciudad"
                    className="w-full rounded-lg border border-[#35364A] bg-[#222438] px-4 py-3 text-[#F5E6D3] outline-none transition focus:border-[#D97F30]"
                  />
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-sm font-semibold text-[#F5E6D3]">
                    Información adicional
                  </label>

                  <textarea
                    value={datosEntrega.informacionAdicional}
                    onChange={(e) =>
                      setDatosEntrega({
                        ...datosEntrega,
                        informacionAdicional: e.target.value,
                      })
                    }
                    placeholder="Piso, departamento, referencias..."
                    rows="3"
                    className="w-full resize-none rounded-lg border border-[#35364A] bg-[#222438] px-4 py-3 text-[#F5E6D3] outline-none transition focus:border-[#D97F30]"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    onClick={finalizarCompra}
                    className="w-full rounded-lg bg-[#D97F30] px-5 py-3 font-bold text-[#010326] transition hover:bg-[#F5A04D]"
                  >
                    Continuar con la compra
                  </button>

                  <button
                    onClick={() => setMostrarFormulario(false)}
                    className="w-full rounded-lg border border-[#D97F30] px-5 py-3 font-semibold text-[#D97F30] transition hover:bg-[#D97F30] hover:text-[#010326]"
                  >
                    Volver al carrito
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-fit rounded-2xl bg-[#17192D] p-6">
                <h2 className="mb-6 text-xl font-bold">Resumen de compra</h2>

                <div className="mb-6 flex justify-between border-b border-[#222438] pb-4">
                  <span className="text-[#F5E6D3]/70">Total</span>

                  <span className="text-2xl font-bold text-[#D97F30]">
                    ${totalPrice()}
                  </span>
                </div>

                <button
                  onClick={() => {
                    if (!usuario) {
                      toast("Para continuar, primero iniciá sesión.");
                      navigate("/login", { state: { desde: "/cart" } });
                      return;
                    }

                    setMostrarFormulario(true);
                  }}
                  className="mb-3 w-full rounded-lg bg-[#D97F30] px-4 py-3 font-bold text-[#010326] transition hover:bg-[#F5A04D]"
                >
                  Finalizar compra
                </button>

                <button
                  onClick={confirmarVaciarCarrito}
                  className="w-full rounded-lg border border-[#D97F30] px-4 py-3 font-semibold text-[#D97F30] transition hover:bg-[#D97F30] hover:text-[#010326]"
                >
                  Vaciar carrito
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
