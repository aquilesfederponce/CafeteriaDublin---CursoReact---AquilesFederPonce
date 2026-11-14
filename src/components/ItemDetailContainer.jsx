import { getProductById } from "../mock/asyncMock";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import Loader from "./Loader";

function ItemDetailContainer() {
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(false);
  const { id } = useParams();
  useEffect(() => {
    window.scrollTo(0, 0);
    getProductById(id)
      .then((resultado) => {
        setProducto(resultado);
      })
      .catch(() => {
        setError(true);
      });
  }, [id]);

  if (error) {
    return <p>Ocurrio en error al cargar los productos, lo sentimos.</p>;
  }

  if (producto === null) {
    return (
      <div className="bg-[#010326]">
        <Loader />;
      </div>
    );
  }

  return <ItemDetail producto={producto} />;
}

export default ItemDetailContainer;
