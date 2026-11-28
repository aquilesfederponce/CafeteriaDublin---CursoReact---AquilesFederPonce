import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const imagenes = import.meta.glob("../assets/logosCafes/*", {
  eager: true,
  import: "default",
});

function ItemDetail({ producto }) {
  const { addItem } = useCart();
  const imagen = imagenes[`../assets/logosCafes/${producto.img}`];

  function agregarAlCarrito(cantidad) {
    const resultado = addItem(producto, cantidad);
    if (resultado === "success") {
      toast.success("¡Producto agregado al carrito!");
    } else if (resultado === "stock") {
      toast.error("No hay suficiente stock disponible.");
    }
  }

  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#010326] px-4 py-6 text-[#F5E6D3]">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 rounded-2xl bg-[#17192D] p-5 shadow-xl md:grid-cols-2 md:gap-8 md:p-8">
        <div className="flex min-h-64 items-center justify-center rounded-xl bg-[#222438] p-5">
          <img
            src={imagen}
            alt={producto.textAlt}
            className="max-h-72 w-full object-contain rounded-lg"
          />
        </div>

        <div className="flex flex-col gap-4 p-1 md:p-2">
          <div>
            <p className="mb-2 text-sm uppercase tracking-wider text-[#D97F30]">
              {producto.category}
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">{producto.name}</h2>
          </div>

          <p className="text-2xl font-semibold text-[#D97F30]">
            ${producto.price}
          </p>

          <p className="leading-relaxed text-gray-300">
            {producto.description}
          </p>

          <p className="text-sm text-gray-400">
            Stock disponible: {producto.stock}
          </p>

          <div className="mt-0">
            <p className="mb-2 font-medium">Cantidad</p>
            <ItemCount stock={producto.stock} onAdd={agregarAlCarrito} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ItemDetail;
