import getProducts from "../mock/asyncMock";
import { useState, useEffect } from "react";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import Loader from "./Loader";
import NotFound from "./NotFound";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const categoriasValidas = [
    "cafe-en-grano",
    "panaderia",
    "pasteleria",
    "catalogo-de-bebidas",
  ];
  const [categoriaInvalida, setCategoriaInvalida] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    const cargarProductos = async () => {
      const productos = await getProducts();
      const categoria = id ? id.replaceAll("-", " ") : null;
      if (categoria) {
        const productosFiltrados = productos.filter((producto) => {
          return producto.category.toLowerCase() === categoria.toLowerCase();
        });
        setItems(productosFiltrados);
      } else {
        setItems(productos);
      }
      setLoading(false);
    };

    cargarProductos();
  }, [id]);

  if (id && !categoriasValidas.includes(id)) {
    return <NotFound />;
  }
  return (
    <div className="bg-[#010326] px-4">
      {loading === true ? <Loader /> : <ItemList items={items} />}
    </div>
  );
}

export default ItemListContainer;
