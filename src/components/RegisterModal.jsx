import { useState, useEffect } from "react";
import { X, Check, AlertCircle } from "lucide-react";

// AJUSTA esta ruta a la de tu endpoint de registro en FastAPI.
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const URL_REGISTRO = `${API_URL}/api/register`;

const FORMULARIO_INICIAL = {
  nombre: "",
  apellido: "",
  tipo_documento: "CC",
  numero_documento: "",
  direccion: "",
  telefono: "",
  email: "",
  password: "",
  confirmPassword: "",
  aceptaTerminos: false,
};

// Borde del campo según su estado: vacío, error o correcto
const claseCampo = (valor, esValido, extra = "") =>
  `w-full rounded-lg border px-3.5 py-2 text-sm focus:ring-2 focus:outline-none ${extra} ${
    !valor
      ? "border-slate-300 focus:ring-cyan-500"
      : esValido
      ? "border-emerald-400 focus:ring-emerald-400"
      : "border-red-400 focus:ring-red-400"
  }`;

const labelClase = "mb-1 block text-xs font-semibold text-slate-700";

const RegisterModal = ({ isOpen, onClose, onRegistroExitoso }) => {
  // Todos los Hooks van ANTES del return condicional.
  const [formData, setFormData] = useState(FORMULARIO_INICIAL);
  const [verPassword, setVerPassword] = useState(false);
  const [mensajeGeneral, setMensajeGeneral] = useState({ tipo: "", texto: "" });
  const [cargando, setCargando] = useState(false);

  // Cerrar con Escape y bloquear el scroll de la página mientras el modal está abierto
  useEffect(() => {
    if (!isOpen) return;
    const alPresionar = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", alPresionar);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", alPresionar);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // ---------- Validaciones en tiempo real ----------
  const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  const nombreValido = formData.nombre.trim().length >= 2 && soloLetras.test(formData.nombre);
  const apellidoValido = formData.apellido.trim().length >= 2 && soloLetras.test(formData.apellido);
  const docValido = /^\d{6,15}$/.test(formData.numero_documento);
  const direccionValida = formData.direccion.trim().length >= 5;
  const telValido = /^\d{7,15}$/.test(formData.telefono);
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const contiene = (texto) => {
    const t = texto.trim().toLowerCase();
    return t.length >= 3 && formData.password.toLowerCase().includes(t);
  };

  const reqPassword = {
    longitud: formData.password.length >= 10,
    mayuscula: /[A-Z]/.test(formData.password),
    minuscula: /[a-z]/.test(formData.password),
    numero: /\d/.test(formData.password),
    especial: /[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`]/.test(formData.password),
    sinNombre: !contiene(formData.nombre) && !contiene(formData.apellido),
  };

  const passwordSegura = Object.values(reqPassword).every(Boolean);
  const coinciden =
    formData.confirmPassword !== "" && formData.password === formData.confirmPassword;

  const formularioValido =
    nombreValido &&
    apellidoValido &&
    docValido &&
    direccionValida &&
    telValido &&
    emailValido &&
    passwordSegura &&
    coinciden &&
    formData.aceptaTerminos;

  // ---------- Eventos ----------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensajeGeneral({ tipo: "", texto: "" });

    if (!formularioValido) {
      setMensajeGeneral({
        tipo: "error",
        texto: "Por favor completa correctamente todos los campos y requisitos de seguridad.",
      });
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch(URL_REGISTRO, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellido: formData.apellido,
          tipo_documento: formData.tipo_documento,
          numero_documento: formData.numero_documento,
          direccion: formData.direccion,
          telefono: formData.telefono,
          email: formData.email,
          password: formData.password,
          rol_id: 3,
        }),
      });

      const datos = await respuesta.json().catch(() => ({}));

      if (!respuesta.ok) {
        // FastAPI devuelve texto (HTTPException) o una lista (error 422)
        const detalleError = Array.isArray(datos.detail)
          ? datos.detail[0]?.msg
          : datos.detail;
        throw new Error(detalleError || "No se pudo registrar el cliente.");
      }

      setMensajeGeneral({
        tipo: "exito",
        texto: "¡Cuenta creada exitosamente! Ya puedes iniciar sesión.",
      });

      setTimeout(() => {
        onRegistroExitoso?.(formData.email);
        setFormData(FORMULARIO_INICIAL);
        setMensajeGeneral({ tipo: "", texto: "" });
        setVerPassword(false);
        onClose();
      }, 1400);
    } catch (error) {
      setMensajeGeneral({ tipo: "error", texto: error.message });
    } finally {
      setCargando(false);
    }
  };

  const requisitos = [
    { ok: reqPassword.longitud, label: "Mínimo 10 caracteres" },
    { ok: reqPassword.mayuscula, label: "Al menos una mayúscula" },
    { ok: reqPassword.minuscula, label: "Al menos una minúscula" },
    { ok: reqPassword.numero, label: "Al menos un número" },
    { ok: reqPassword.especial, label: "Un carácter especial (@#$%!)" },
    { ok: reqPassword.sinNombre, label: "No contiene nombre ni apellido" },
  ];

  const tipoPassword = verPassword ? "text" : "password";

  // ---------- Interfaz ----------
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-t-4 border-cyan-500 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-[#051d2e]">
            Registro de <span className="text-cyan-600">Cliente</span>
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Completa tus datos para crear tu cuenta en{" "}
            <span className="font-semibold">Bitnova</span>
          </p>
        </div>

        {mensajeGeneral.texto && (
          <div
            className={`mb-4 flex items-center gap-2 rounded-lg border p-3 text-sm ${
              mensajeGeneral.tipo === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{mensajeGeneral.texto}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Nombre y apellido */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClase}>Nombre *</label>
              <input
                type="text"
                name="nombre"
                maxLength={50}
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej. Carlos"
                className={claseCampo(formData.nombre, nombreValido)}
              />
            </div>
            <div>
              <label className={labelClase}>Apellido *</label>
              <input
                type="text"
                name="apellido"
                maxLength={50}
                value={formData.apellido}
                onChange={handleChange}
                placeholder="Ej. Ramírez"
                className={claseCampo(formData.apellido, apellidoValido)}
              />
            </div>
          </div>

          {/* Documento */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClase}>Tipo de documento *</label>
              <select
                name="tipo_documento"
                value={formData.tipo_documento}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="CC">Cédula de Ciudadanía (CC)</option>
                <option value="TI">Tarjeta de Identidad (TI)</option>
                <option value="CE">Cédula de Extranjería (CE)</option>
                <option value="PAS">Pasaporte</option>
              </select>
            </div>
            <div>
              <label className={labelClase}>Número de documento *</label>
              <input
                type="text"
                name="numero_documento"
                maxLength={15}
                value={formData.numero_documento}
                onChange={handleChange}
                placeholder="Solo números (6 a 15 dígitos)"
                className={claseCampo(formData.numero_documento, docValido)}
              />
            </div>
          </div>

          {/* Dirección y teléfono */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClase}>Dirección *</label>
              <input
                type="text"
                name="direccion"
                maxLength={120}
                value={formData.direccion}
                onChange={handleChange}
                placeholder="Cra 50 # 45-20, Bello"
                className={claseCampo(formData.direccion, direccionValida)}
              />
            </div>
            <div>
              <label className={labelClase}>Teléfono *</label>
              <input
                type="tel"
                name="telefono"
                maxLength={15}
                value={formData.telefono}
                onChange={handleChange}
                placeholder="3001234567"
                className={claseCampo(formData.telefono, telValido)}
              />
            </div>
          </div>

          {/* Correo */}
          <div>
            <label className={labelClase}>Correo electrónico *</label>
            <input
              type="email"
              name="email"
              maxLength={100}
              value={formData.email}
              onChange={handleChange}
              placeholder="cliente@correo.com"
              className={claseCampo(formData.email, emailValido)}
            />
          </div>

          {/* Contraseñas */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClase}>Contraseña *</label>
              <div className="relative">
                <input
                  type={tipoPassword}
                  name="password"
                  maxLength={50}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mínimo 10 caracteres"
                  className={claseCampo(formData.password, passwordSegura, "pr-14")}
                />
                <button
                  type="button"
                  onClick={() => setVerPassword(!verPassword)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-semibold text-slate-500 hover:text-cyan-600"
                >
                  {verPassword ? "Ocultar" : "Ver"}
                </button>
              </div>
            </div>

            <div>
              <label className={labelClase}>Confirmar contraseña *</label>
              <input
                type={tipoPassword}
                name="confirmPassword"
                maxLength={50}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repite la contraseña"
                className={claseCampo(formData.confirmPassword, coinciden)}
              />
              {formData.confirmPassword && !coinciden && (
                <p className="mt-1 text-xs text-red-600">Las contraseñas no coinciden.</p>
              )}
            </div>
          </div>

          {/* Requisitos de la contraseña */}
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="mb-2 text-xs font-semibold text-slate-700">Requisitos de seguridad:</p>
            <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
              {requisitos.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-1.5 ${
                    item.ok ? "font-medium text-emerald-600" : "text-slate-500"
                  }`}
                >
                  <Check className={`h-3.5 w-3.5 ${item.ok ? "opacity-100" : "opacity-30"}`} />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Tratamiento de datos */}
          <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-600 select-none">
            <input
              type="checkbox"
              name="aceptaTerminos"
              checked={formData.aceptaTerminos}
              onChange={handleChange}
              className="mt-0.5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
            />
            <span>Acepto la política de tratamiento de datos personales. *</span>
          </label>

          {/* Botones */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={cargando || !formularioValido}
              className="cursor-pointer rounded-lg bg-[#051d2e] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cargando ? "Registrando..." : "Crear cuenta"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;