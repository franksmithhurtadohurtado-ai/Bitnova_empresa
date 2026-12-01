import { useEffect, useState } from "react";

import imagen1 from "../images/imangen1.png";
import imagen2 from "../images/imagen2.png";
import imagen3 from "../images/imagen3.png";
import imagen4 from "../images/imagen4.png";
import imagen5 from "../images/imagen5.png";
import imagen6 from "../images/imagen6.png";
import imagen7 from "../images/imagen7.jpg";
import imagen8 from "../images/imagen8.png";
import imagen9 from "../images/imagen9.png";
import imagen10 from "../images/imagen10.jpg";

const images = [
  {
    id: 1,
    image: imagen1,
    title: "Cámara Digital Inteligente",
    description: "Captura momentos con alta definición y conectividad avanzada."
  },
  {
    id: 2,
    image: imagen2,
    title: "Smartphones de Última Generación",
    description: "Rendimiento, diseño moderno y cámaras profesionales en tus manos."
  },
  {
    id: 3,
    image: imagen3,
    title: "Audífonos Inalámbricos Over-Ear",
    description: "Sonido envolvente y comodidad para disfrutar tu música favorita."
  },
  {
    id: 4,
    image: imagen4,
    title: "Realidad Virtual",
    description: "Sumérgete en experiencias digitales interactivas de otro nivel."
  },
  {
    id: 5,
    image: imagen5,
    title: "Audífonos Bluetooth TWS",
    description: "Portabilidad total con estuche de carga inteligente e indicador LED."
  },
  {
    id: 6,
    image: imagen6,
    title: "Escáner Fotográfico y Documental",
    description: "Digitaliza tus recuerdos y documentos con rapidez y precisión."
  },
  {
    id: 7,
    image: imagen7,
    title: "Electrodomésticos Modernos",
    description: "Tecnología práctica y elegante para facilitar tu día a día."
  },
  {
    id: 8,
    image: imagen8,
    title: "Smartwatches y Wearables",
    description: "Mantente conectado y monitorea tu actividad desde tu muñeca."
  },
  {
    id: 9,
    image: imagen9,
    title: "Consolas y Videojuegos",
    description: "Entretenimiento portátil y en casa con los mejores títulos."
  },
  {
    id: 10,
    image: imagen10,
    title: "Televisores Smart TV",
    description: "Calidad de imagen superior para disfrutar tus series y películas."
  }
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentImage = images[currentIndex];

  const previousImage = () => {
    setCurrentIndex((previous) =>
      previous === 0 ? images.length - 1 : previous - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((previous) => (previous + 1) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Encabezado de sección */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-[#212529] md:text-3xl">
          Conoce nuestro mundo tecnológico
        </h2>
        <p className="mt-1 text-base text-slate-500">
          Innovación, conocimiento y soluciones para el futuro.
        </p>
      </div>

      {/* Contenedor compacto (max-w-[850px], fondo claro, sombra suave) */}
      <div className="relative mx-auto flex h-[360px] w-full max-w-[850px] items-center justify-center overflow-hidden rounded-2xl bg-[#f8f9fa] shadow-[0_10px_25px_rgba(0,0,0,0.12)] md:h-[450px]">
        <img
          src={currentImage.image}
          alt={currentImage.title}
          className="h-full w-full object-contain px-5 pt-5 pb-[115px] transition-transform duration-400 ease-in-out"
        />

        {/* Leyenda inferior con degradado */}
        <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/85 to-transparent px-6 pt-9 pb-4 text-left text-white">
          <h3 className="mb-1.5 text-xl font-bold md:text-[1.4rem]">
            {currentImage.title}
          </h3>
          <p className="mb-1.5 text-sm text-[#e0e0e0] md:text-[0.95rem]">
            {currentImage.description}
          </p>
          <span className="text-xs opacity-80">
            Imagen {currentIndex + 1} de {images.length}
          </span>
        </div>

        {/* Botón anterior circular */}
        <button
          onClick={previousImage}
          aria-label="Imagen anterior"
          className="absolute top-1/2 left-4 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-black/50 text-lg text-white transition duration-200 hover:scale-108 hover:bg-black/85"
        >
          ❮
        </button>

        {/* Botón siguiente circular */}
        <button
          onClick={nextImage}
          aria-label="Imagen siguiente"
          className="absolute top-1/2 right-4 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-black/50 text-lg text-white transition duration-200 hover:scale-108 hover:bg-black/85"
        >
          ❯
        </button>
      </div>

      {/* Indicadores inferiores (punto activo tipo píldora w-7) */}
      <div className="mt-4.5 flex justify-center gap-2.5">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Mostrar imagen ${index + 1}`}
            aria-current={currentIndex === index ? "true" : undefined}
            className={`h-3 cursor-pointer border-none p-0 transition-all duration-300 ${
              currentIndex === index
                ? "w-7 rounded-md bg-[#0d6efd]"
                : "w-3 rounded-full bg-[#ced4da] hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Carousel;
