import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const carritoGuardado = localStorage.getItem("cart");
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addItem(producto, cantidad) {
    const cafeExiste = cart.find((item) => {
      return item.id === producto.id;
    });

    if (cafeExiste) {
      const cantidadTotal = cafeExiste.quantity + cantidad;

      if (cantidadTotal > producto.stock) {
        return "stock";
      }

      const cafeEnCarrito = cart.map((item) => {
        if (item.id === producto.id) {
          return { ...item, quantity: item.quantity + cantidad };
        } else {
          return item;
        }
      });

      setCart(cafeEnCarrito);
      return "success";
    } else {
      if (cantidad > producto.stock) {
        return "stock";
      }

      setCart([...cart, { ...producto, quantity: cantidad }]);
      return "success";
    }
  }

  function removeItem(itemId) {
    const cafeEnCarrito = cart.filter((item) => {
      return item.id !== itemId;
    });

    setCart(cafeEnCarrito);
  }

  function clearCart() {
    setCart([]);
  }

  function isInCart(id) {
    const estaEnCarrito = cart.some((item) => {
      return item.id === id;
    });

    return estaEnCarrito;
  }

  function totalItems() {
    const totalCarrito = cart.reduce((acumulador, item) => {
      return acumulador + item.quantity;
    }, 0);

    return totalCarrito;
  }

  function totalPrice() {
    const precioTotal = cart.reduce((acumulador, item) => {
      return acumulador + item.price * item.quantity;
    }, 0);
    return precioTotal;
  }

  function updateQuantity(itemId, nuevaCantidad) {
    const carritoActualizado = cart.map((item) => {
      if (item.id === itemId) {
        if (nuevaCantidad < 1 || nuevaCantidad > item.stock) {
          return item;
        }
        return { ...item, quantity: nuevaCantidad };
      } else {
        return item;
      }
    });

    setCart(carritoActualizado);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart,
        isInCart,
        totalItems,
        totalPrice,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
