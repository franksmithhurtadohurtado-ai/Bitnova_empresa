import { Routes, Route, Link, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import RecoverPassword from "./components/RecoverPassword.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import Index from "./pages/index.jsx";
import Nosotros from "./pages/nosotros.jsx";
import Contacto from "./pages/Contacto2.jsx";

const App = () => {
  const location = useLocation();
  const esRutaAdmin = location.pathname.startsWith("/admin");

  if (esRutaAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fa] text-[#212529]">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Rutas de autenticación */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/recover-password" element={<RecoverPassword />} />
          <Route path="/recuperar" element={<RecoverPassword />} />
          <Route path="/recuperar-contrasena" element={<RecoverPassword />} />

          <Route
            path="*"
            element={
              <div className="mx-auto my-20 max-w-xl px-4 text-center">
                <h1 className="text-6xl font-extrabold text-[#0d6efd]">404</h1>
                <p className="mt-3 text-lg text-slate-600">
                  La página que buscas no existe.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-block rounded-lg bg-[#0d6efd] px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-blue-700"
                >
                  Volver al inicio
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
