import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { neon } from "@neondatabase/serverless";

const sql = neon(import.meta.env.VITE_DATABASE_URL);

const hashearPassword = async (texto) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(texto.trim());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
};

const Register = () => {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [verPassword, setVerPassword] = useState(false);

  const [errores, setErrores] = useState({});
  const [mensajeGeneral, setMensajeGeneral] = useState({ tipo: "", texto: "" });
  const [cargando, setCargando] = useState(false);

  const esEmailValido = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  const esPasswordValida = (clave) => clave.length >= 6;

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!nombre.trim()) {
      nuevosErrores.nombre = "El nombre completo es obligatorio.";
    } else if (nombre.trim().length < 3) {
      nuevosErrores.nombre = "Ingresa un nombre válido (mínimo 3 caracteres).";
    }

    if (!email.trim()) {
      nuevosErrores.email = "El correo electrónico es obligatorio.";
    } else if (!esEmailValido(email)) {
      nuevosErrores.email = "El formato del correo electrónico no es válido.";
    }

    if (!password.trim()) {
      nuevosErrores.password = "La contraseña es obligatoria.";
    } else if (!esPasswordValida(password)) {
      nuevosErrores.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    if (!confirmPassword.trim()) {
      nuevosErrores.confirmPassword = "Debes confirmar tu contraseña.";
    } else if (password !== confirmPassword) {
      nuevosErrores.confirmPassword = "Las contraseñas no coinciden.";
    }

    if (!aceptaTerminos) {
      nuevosErrores.terminos = "Debes aceptar los términos y condiciones.";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setMensajeGeneral({ tipo: "", texto: "" });

    if (!validarFormulario()) return;

    setCargando(true);

    try {
      const id = crypto.randomUUID();
      const rol = "usuario";
      const passwordHasheada = await hashearPassword(password);

      await sql`
        INSERT INTO usuarios (id, nombre, email, password, rol)
        VALUES (${id}, ${nombre.trim()}, ${email.trim().toLowerCase()}, ${passwordHasheada}, ${rol})
      `;

      setMensajeGeneral({
        tipo: "exito",
        texto: "¡Cuenta creada exitosamente! Redirigiendo al inicio de sesión..."
      });

      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      console.error("Error completo de Neon:", error);
      if (error.message?.includes("unique") || error.code === "23505") {
        setMensajeGeneral({
          tipo: "error",
          texto: "Este correo electrónico ya está registrado."
        });
      } else {
        setMensajeGeneral({
          tipo: "error",
          texto: `Error de Neon: ${error.message || "No se pudo guardar el usuario."}`
        });
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 flex items-center justify-center min-h-[75vh]">
      <div className="bg-white rounded-2xl shadow-lg border-t-4 border-cyan-500 p-6 sm:p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#051d2e]">
            Crear <span className="text-cyan-600">Cuenta</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Únete a <span className="font-semibold">Bitnova</span> y accede a nuestros servicios
          </p>
        </div>

        {mensajeGeneral.texto && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm border ${
              mensajeGeneral.tipo === "error"
                ? "bg-red-50 border-red-200 text-red-700"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}
          >
            {mensajeGeneral.texto}
          </div>
        )}

        <form onSubmit={manejarRegistro} noValidate className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Nombre completo
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Lucho Gómez"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition ${
                errores.nombre
                  ? "border-red-400 focus:ring-red-400"
                  : nombre.trim().length >= 3
                  ? "border-emerald-400 focus:ring-emerald-400"
                  : "border-slate-300 focus:ring-cyan-500"
              }`}
            />
            {errores.nombre && (
              <p className="text-xs text-red-600 mt-1">{errores.nombre}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="lucho@gmail.com"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition ${
                errores.email
                  ? "border-red-400 focus:ring-red-400"
                  : email && esEmailValido(email)
                  ? "border-emerald-400 focus:ring-emerald-400"
                  : "border-slate-300 focus:ring-cyan-500"
              }`}
            />
            {errores.email ? (
              <p className="text-xs text-red-600 mt-1">{errores.email}</p>
            ) : (
              email &&
              esEmailValido(email) && (
                <p className="text-xs text-emerald-600 mt-1">✓ Formato de correo válido</p>
              )
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={verPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition pr-16 ${
                  errores.password
                    ? "border-red-400 focus:ring-red-400"
                    : password && esPasswordValida(password)
                    ? "border-emerald-400 focus:ring-emerald-400"
                    : "border-slate-300 focus:ring-cyan-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setVerPassword(!verPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-cyan-600 bg-transparent border-none cursor-pointer"
              >
                {verPassword ? "Ocultar" : "Ver"}
              </button>
            </div>
            {errores.password && (
              <p className="text-xs text-red-600 mt-1">{errores.password}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Confirmar contraseña
            </label>
            <input
              type={verPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repite tu contraseña"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition ${
                errores.confirmPassword
                  ? "border-red-400 focus:ring-red-400"
                  : confirmPassword && password === confirmPassword
                  ? "border-emerald-400 focus:ring-emerald-400"
                  : "border-slate-300 focus:ring-cyan-500"
              }`}
            />
            {errores.confirmPassword ? (
              <p className="text-xs text-red-600 mt-1">{errores.confirmPassword}</p>
            ) : (
              confirmPassword &&
              password === confirmPassword && (
                <p className="text-xs text-emerald-600 mt-1">✓ Las contraseñas coinciden</p>
              )
            )}
          </div>

          <div>
            <label className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={aceptaTerminos}
                onChange={(e) => setAceptaTerminos(e.target.checked)}
                className="mt-1 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
              />
              <span>
                Acepto los términos y condiciones y la política de tratamiento de datos.
              </span>
            </label>
            {errores.terminos && (
              <p className="text-xs text-red-600 mt-1">{errores.terminos}</p>
            )}
          </div>

                    <button
            type="submit"
            disabled={cargando}
            className="w-full bg-[#051d2e] hover:bg-cyan-600 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer shadow-sm"
          >
            {cargando ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center text-sm text-slate-600">
          ¿Ya tienes una cuenta?{" "}
          <Link
            to="/login"
            className="font-semibold text-cyan-600 hover:text-[#051d2e] no-underline"
          >
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Register;
