import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RecoverPassword from "./RecoverPassword";
import RegisterModal from "./RegisterModal";

const Login = () => {
  const navigate = useNavigate();

  // Estados para vistas secundarias (Recuperar contraseña y Modal de registro)
  const [mostrarRecuperar, setMostrarRecuperar] = useState(false);
  const [modalRegistroAbierto, setModalRegistroAbierto] = useState(false);

  // Estados del formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recordarme, setRecordarme] = useState(false);
  const [verPassword, setVerPassword] = useState(false);

  // Estados de validación y retroalimentación visual
  const [errores, setErrores] = useState({});
  const [mensajeGeneral, setMensajeGeneral] = useState({ tipo: "", texto: "" });
  const [cargando, setCargando] = useState(false);

  const esEmailValido = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!email.trim()) {
      nuevosErrores.email = "El correo electrónico es obligatorio.";
    } else if (!esEmailValido(email)) {
      nuevosErrores.email = "El formato del correo electrónico no es válido.";
    }

    if (!password.trim()) {
      nuevosErrores.password = "La contraseña es obligatoria.";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarLogin = async (e) => {
    e.preventDefault();
    setMensajeGeneral({ tipo: "", texto: "" });

    if (!validarFormulario()) return;

    setCargando(true);

    try {
      const respuesta = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.detail || "Credenciales incorrectas.");
      }

      if (recordarme) {
        localStorage.setItem("usuarioBitnova", JSON.stringify(datos.usuario));
      } else {
        sessionStorage.setItem("usuarioBitnova", JSON.stringify(datos.usuario));
      }

      setMensajeGeneral({
        tipo: "exito",
        texto: `¡Bienvenido ${datos.usuario.nombre} (${datos.usuario.rol})! Redirigiendo...`,
      });

      setTimeout(() => {
        if (datos.usuario.rol === "Administrador" || datos.usuario.rol === "Empleado") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 1100);
    } catch (error) {
      setMensajeGeneral({
        tipo: "error",
        texto: error.message || "No se pudo conectar con el servidor FastAPI.",
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-6xl items-center justify-center px-4 py-12">
      {mostrarRecuperar ? (
        <RecoverPassword onVolverLogin={() => setMostrarRecuperar(false)} />
      ) : (
        <div className="w-full max-w-md rounded-2xl border-t-4 border-[#051d2e] bg-white p-6 shadow-lg sm:p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-[#051d2e] sm:text-3xl">
              Iniciar <span className="text-cyan-600">Sesión</span>
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Accede a tu cuenta en <span className="font-semibold">Bitnova</span>
            </p>
          </div>

          {mensajeGeneral.texto && (
            <div
              className={`mb-4 rounded-lg border p-3 text-sm ${
                mensajeGeneral.tipo === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              {mensajeGeneral.texto}
            </div>
          )}

          <form onSubmit={manejarLogin} noValidate className="space-y-4">
            {/* Correo electrónico */}
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className={`w-full rounded-lg border px-4 py-2.5 text-sm transition focus:ring-2 focus:outline-none ${
                  errores.email
                    ? "border-red-400 focus:ring-red-400"
                    : email && esEmailValido(email)
                    ? "border-emerald-400 focus:ring-emerald-400"
                    : "border-slate-300 focus:ring-cyan-500"
                }`}
              />
              {errores.email ? (
                <p className="mt-1 text-xs text-red-600">{errores.email}</p>
              ) : (
                email &&
                esEmailValido(email) && (
                  <p className="mt-1 text-xs text-emerald-600">✓ Formato de correo válido</p>
                )
              )}
            </div>

            {/* Contraseña */}
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={verPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className={`w-full rounded-lg border px-4 py-2.5 pr-16 text-sm transition focus:ring-2 focus:outline-none ${
                    errores.password
                      ? "border-red-400 focus:ring-red-400"
                      : "border-slate-300 focus:ring-cyan-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setVerPassword(!verPassword)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-none bg-transparent text-xs font-semibold text-slate-500 hover:text-cyan-600"
                >
                  {verPassword ? "Ocultar" : "Ver"}
                </button>
              </div>
              {errores.password && (
                <p className="mt-1 text-xs text-red-600">{errores.password}</p>
              )}
            </div>

            {/* Recordarme y Recuperar contraseña */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-slate-600 select-none">
                <input
                  type="checkbox"
                  checked={recordarme}
                  onChange={(e) => setRecordarme(e.target.checked)}
                  className="rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                />
                <span>Recordarme</span>
              </label>

              <button
                type="button"
                onClick={() => setMostrarRecuperar(true)}
                className="cursor-pointer border-none bg-transparent p-0 font-medium text-cyan-600 hover:text-[#051d2e]"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="w-full cursor-pointer rounded-lg bg-[#051d2e] py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-cyan-600 disabled:opacity-60"
            >
              {cargando ? "Verificando..." : "Iniciar sesión"}
            </button>
          </form>

          {/* Enlace para abrir el Modal de Registro */}
          <div className="mt-6 border-t border-slate-100 pt-4 text-center text-sm text-slate-600">
            ¿Aún no tienes una cuenta?{" "}
            <button
              type="button"
              onClick={() => setModalRegistroAbierto(true)}
              className="cursor-pointer border-none bg-transparent p-0 font-semibold text-cyan-600 hover:text-[#051d2e]"
            >
              Crear una cuenta
            </button>
          </div>
        </div>
      )}

      {/* Modal de Registro de Clientes */}
      <RegisterModal
        isOpen={modalRegistroAbierto}
        onClose={() => setModalRegistroAbierto(false)}
        onRegistroExitoso={(correoRegistrado) => {
          setEmail(correoRegistrado);
          setMensajeGeneral({
            tipo: "exito",
            texto: "Cuenta registrada correctamente. Ahora inicia sesión.",
          });
        }}
      />
    </main>
  );
};

export default Login;
