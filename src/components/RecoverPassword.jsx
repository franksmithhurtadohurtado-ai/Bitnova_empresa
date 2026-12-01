import { useState } from "react";

const RecoverPassword = ({ onVolverLogin }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const validarEmail = (correo) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  };

  const manejarRecuperacion = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!email.trim()) {
      setError("El correo electrónico es obligatorio.");
      return;
    }

    if (!validarEmail(email)) {
      setError("Ingresa un formato de correo electrónico válido (ej. usuario@dominio.com).");
      return;
    }

    setCargando(true);

    // Estructura lista para conectar con tu API Backend
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setExito(
        `Si el correo ${email} está registrado, recibirás un enlace para restablecer tu contraseña.`
      );
      setEmail("");
    } catch {
      setError("Ocurrió un error al procesar la solicitud. Intenta nuevamente.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border-t-4 border-cyan-500 p-6 sm:p-8 w-full max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[#051d2e]">
          Recuperar <span className="text-cyan-600">Contraseña</span>
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Ingresa tu correo registrado y te enviaremos instrucciones de recuperación.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {exito && (
        <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
          {exito}
        </div>
      )}

      <form onSubmit={manejarRecuperacion} noValidate className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Correo electrónico
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@hightech.com.co"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition ${
              error
                ? "border-red-400 focus:ring-red-400"
                : email && validarEmail(email)
                ? "border-emerald-400 focus:ring-emerald-400"
                : "border-slate-300 focus:ring-cyan-500"
            }`}
          />
          {email && !validarEmail(email) && (
            <span className="text-xs text-red-600 mt-1 block">
              Formato de correo incompleto.
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={cargando}
          className="w-full bg-[#051d2e] hover:bg-cyan-600 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          {cargando ? "Enviando solicitud..." : "Recuperar contraseña"}
        </button>
      </form>

      <div className="mt-6 pt-4 border-t border-slate-100 text-center">
        <button
          type="button"
          onClick={onVolverLogin}
          className="text-sm font-semibold text-cyan-600 hover:text-[#051d2e] transition-colors cursor-pointer bg-transparent border-none"
        >
          ← Volver al inicio de sesión
        </button>
      </div>
    </div>
  );
};

export default RecoverPassword;
