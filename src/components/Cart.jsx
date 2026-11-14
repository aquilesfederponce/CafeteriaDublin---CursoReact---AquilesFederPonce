import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import Swal from "sweetalert2";

function Cart() {
  const { cart, totalPrice, clearCart } = useCart();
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

            <div className="h-fit rounded-2xl bg-[#17192D] p-6">
              <h2 className="mb-6 text-xl font-bold">Resumen de compra</h2>

              <div className="mb-6 flex justify-between border-b border-[#222438] pb-4">
                <span className="text-[#F5E6D3]/70">Total</span>

                <span className="text-2xl font-bold text-[#D97F30]">
                  ${totalPrice()}
                </span>
              </div>

              <button className="mb-3 w-full rounded-lg bg-[#D97F30] px-4 py-3 font-bold text-[#010326] transition hover:bg-[#F5A04D]">
                Finalizar compra
              </button>

              <button
                onClick={confirmarVaciarCarrito}
                className="w-full rounded-lg border border-[#D97F30] px-4 py-3 font-semibold text-[#D97F30] transition hover:bg-[#D97F30] hover:text-[#010326]"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
