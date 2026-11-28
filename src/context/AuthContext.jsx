import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../config/config";

const AuthContext = createContext();

const proveedorGoogle = new GoogleAuthProvider();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const desuscribir = onAuthStateChanged(auth, (usuarioActual) => {
      setUsuario(usuarioActual);
      setCargando(false);
    });
    return () => desuscribir();
  }, []);

  function registrar(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function iniciarSesion(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function iniciarSesionGoogle() {
    return signInWithPopup(auth, proveedorGoogle);
  }

  function cerrarSesion() {
    return signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        iniciarSesion,
        iniciarSesionGoogle,
        registrar,
        cerrarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
