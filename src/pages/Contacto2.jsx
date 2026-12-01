import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const Contacto = () => {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
    e.target.reset();
  };

  return (
    <section className="mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-semibold tracking-wide text-[#0d6efd] uppercase">
          Atención al cliente
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#212529] md:text-4xl">
          Contáctanos
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-500 sm:text-lg">
          Estamos disponibles para atender tus inquietudes.
        </p>
      </div>

      {/* Cuadrícula responsiva: Información a la izquierda + Formulario a la derecha */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Tarjeta de Información de contacto (5 columnas en PC) */}
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
          <h2 className="text-xl font-bold text-[#212529]">
            Información de contacto
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Comunícate directamente por cualquiera de nuestros canales.
          </p>

          <div className="mt-6 space-y-5">
            {/* Correo */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#212529]">
                  Correo electrónico
                </p>
                <p className="text-sm text-slate-600">contacto@miempresa.com</p>
              </div>
            </div>

            {/* Teléfono */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#212529]">Teléfono</p>
                <p className="text-sm text-slate-600">+57 300 000 0000</p>
              </div>
            </div>

            {/* Dirección */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#212529]">Dirección</p>
                <p className="text-sm text-slate-600">Medellín, Colombia</p>
              </div>
            </div>

            {/* Horario */}
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#212529]">
                  Horario de atención
                </p>
                <p className="text-sm text-slate-600">
                  Lunes a viernes, de 8:00 a. m. a 5:00 p. m.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulario de envío de mensaje (7 columnas en PC) */}
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-bold text-[#212529]">
            Envíanos un mensaje
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Completa el formulario y te responderemos a la brevedad.
          </p>

          {enviado && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 p-3.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>¡Mensaje enviado correctamente! Pronto nos pondremos en contacto.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nombre completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  required
                  placeholder="correo@ejemplo.com"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Asunto
              </label>
              <input
                type="text"
                required
                placeholder="Consulta sobre productos o servicios"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Mensaje
              </label>
              <textarea
                rows="4"
                required
                placeholder="Escribe aquí tu inquietud..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/20 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0d6efd] px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-blue-700 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>Enviar mensaje</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
