import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const imagenes = import.meta.glob("../assets/logosCafes/*", {
  eager: true,
  import: "default",
});

function CartItem({ item }) {
  const imagen = imagenes[`../assets/logosCafes/${item.img}`];
  const { removeItem, updateQuantity } = useCart();
  function eliminarProducto() {
    removeItem(item.id);
    toast.error("Producto eliminado del carrito");
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-[#17192D] p-4 sm:flex-row sm:items-center">
      <img
        src={imagen}
        alt={item.textAlt}
        className="h-28 w-full rounded-lg bg-[#222438] object-contain sm:w-28 rounded-lg"
      />

      <div className="flex-1">
        <h2 className="mb-2 text-xl font-semibold">{item.name}</h2>

        <p className="font-semibold text-[#D97F30]">${item.price}</p>

        <p className="mt-1 text-xs text-[#F5E6D3]/50">
          Stock disponible: {item.stock} unidades
        </p>

        <div className="mt-3">
          <p className="mb-2 text-sm text-[#F5E6D3]/70">Cantidad</p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="h-8 w-8 rounded-md bg-[#D97F30] font-bold text-[#010326] disabled:opacity-40"
            >
              -
            </button>

            <span className="min-w-5 text-center">{item.quantity}</span>

            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              className="h-8 w-8 rounded-md bg-[#D97F30] font-bold text-[#010326] disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <p className="font-semibold text-[#D97F30]">
          Subtotal: ${item.price * item.quantity}
        </p>

        <button
          onClick={eliminarProducto}
          className="flex items-center gap-2 rounded-lg bg-[#222438] px-3 py-2 text-sm text-[#F5E6D3] transition hover:bg-[#D97F30] hover:text-[#010326]"
        >
          <span>Eliminar</span>
          <span>🗑</span>
        </button>
      </div>
    </div>
  );
}

export default CartItem;
