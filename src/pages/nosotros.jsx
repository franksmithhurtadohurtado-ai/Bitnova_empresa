import { Target, Eye, Cpu } from "lucide-react";

const Nosotros = () => {
  return (
    <section className="mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Encabezado e introducción */}
      <div className="rounded-2xl bg-white p-8 shadow-sm md:p-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#0d6efd]">
          <Cpu className="h-4 w-4" />
          <span>Sobre Nosotros</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#212529] md:text-4xl">
          ¿Quiénes somos?
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-slate-600 md:text-xl">
          Somos una empresa comprometida con la innovación, el desarrollo
          tecnológico y la transformación digital.
        </p>

        <p className="mt-3 text-base leading-relaxed text-slate-500">
          Nuestro propósito es ofrecer soluciones tecnológicas que permitan
          mejorar los procesos de las organizaciones, promoviendo el uso de
          herramientas digitales y nuevas tecnologías.
        </p>
      </div>

      {/* Tarjetas de Misión y Visión (1 columna en móvil, 2 en tableta/PC) */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Misión */}
        <div className="flex h-full flex-col justify-between rounded-2xl border-t-4 border-[#0d6efd] bg-white p-8 shadow-sm transition hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0d6efd]">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-[#0d6efd]">Misión</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Ofrecer soluciones tecnológicas innovadoras que contribuyan al
              crecimiento y desarrollo de nuestros clientes.
            </p>
          </div>
        </div>

        {/* Visión */}
        <div className="flex h-full flex-col justify-between rounded-2xl border-t-4 border-[#0d6efd] bg-white p-8 shadow-sm transition hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0d6efd]">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-[#0d6efd]">Visión</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Ser una empresa reconocida por su innovación, calidad y compromiso
              con la transformación digital.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Nosotros;
