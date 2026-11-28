import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import NotFound from "./components/NotFound";
import { useLocation, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import Login from "./components/Login";

function App() {
  const location = useLocation();
  return (
    <>
      <AuthProvider>
        {location.pathname !== "/login" && <Navbar />}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 1500,
            style: {
              background: "#17192D",
              color: "#F5E6D3",
              border: "1px solid #D97F30",
            },
          }}
        />
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:id" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {location.pathname !== "/login" && <Footer />}
      </AuthProvider>
    </>
  );
}

export default App;
