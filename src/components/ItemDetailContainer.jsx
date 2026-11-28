import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import Loader from "./Loader";
import NotFound from "./NotFound";
import { getDocs, collection, query, where } from "firebase/firestore";
import { db } from "../config/config";

function ItemDetailContainer() {
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
    setProducto(null);
    setError(false);
    setLoading(true);

    const cargarProducto = async () => {
      try {
        const productosRef = collection(db, "productos");
        const consulta = query(productosRef, where("id", "==", id));

        const respuesta = await getDocs(consulta);
        const resultado = respuesta.docs[0]?.data();

        if (!resultado) {
          setError(true);
          return;
        }

        setProducto(resultado);
      } catch (error) {
        console.error("Error al cargar el producto:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    cargarProducto();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-112px)] items-center justify-center bg-[#010326]">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <NotFound
        titulo="¡Ups! No encontramos el producto"
        mensaje="No pudimos encontrar el producto o cargar su información."
      />
    );
  }

  return <ItemDetail producto={producto} />;
}

export default ItemDetailContainer;
