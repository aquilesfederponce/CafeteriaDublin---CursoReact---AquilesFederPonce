import { useState, useEffect } from "react";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import Loader from "./Loader";
import NotFound from "./NotFound";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../config/config";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { id } = useParams();

  const categoriasValidas = [
    "cafe-en-grano",
    "panaderia",
    "pasteleria",
    "catalogo-de-bebidas",
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError(false);

    const cargarProductos = async () => {
      try {
        const productosRef = collection(db, "productos");
        const categoria = id
          ? id
              .replaceAll("-", " ")
              .replace(/^./, (letra) => letra.toUpperCase())
          : null;

        const consulta = categoria
          ? query(productosRef, where("category", "==", categoria))
          : productosRef;

        const respuesta = await getDocs(consulta);

        const productos = respuesta.docs.map((doc) => {
          return doc.data();
        });

        setItems(productos);
      } catch (error) {
        console.error("Error al cargar productos:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    cargarProductos();
  }, [id]);

  if (id && !categoriasValidas.includes(id)) {
    return <NotFound />;
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-112px)] bg-[#010326]">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <NotFound
        titulo="¡Ups! Algo salió mal"
        mensaje="No pudimos cargar los productos. Intentá nuevamente más tarde."
      />
    );
  }

  return (
    <div className="bg-[#010326] px-4">
      <ItemList items={items} />
    </div>
  );
}

export default ItemListContainer;
