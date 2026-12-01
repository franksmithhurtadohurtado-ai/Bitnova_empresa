import { Link } from "react-router-dom";
import { ShieldCheck, Zap, Headphones } from "lucide-react";
import Carousel from "../components/Carousel";

const Index = () => {
  return (
    <div>
      {/* Hero / Bienvenida */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-semibold tracking-wide text-[#0d6efd] uppercase">
          Tecnología e Innovación
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#212529] sm:text-4xl md:text-5xl">
          Bienvenidos a Bitnova
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-500 sm:text-lg">
          Conoce nuestras soluciones y servicios tecnológicos diseñados para potenciar tu hogar y tu negocio.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/nosotros"
            className="rounded-lg bg-[#0d6efd] px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-blue-700"
          >
            Conocer más
          </Link>
          <Link
            to="/contacto"
            className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Contáctanos
          </Link>
        </div>
      </section>

      {/* Carrusel principal */}
      <Carousel />

      {/* Sección de beneficios / propuesta de valor */}
      <section className="mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#212529]">
              Tecnología de Vanguardia
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Equipos y dispositivos de última generación seleccionados para ofrecer el máximo rendimiento.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#212529]">
              Calidad Garantizada
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Respaldo total en cada producto y solución digital con estándares certificados.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#0d6efd]">
              <Headphones className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#212529]">
              Soporte Especializado
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Acompañamiento técnico personalizado antes, durante y después de tu compra.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
