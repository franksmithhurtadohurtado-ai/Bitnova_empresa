import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "573001234567";
  const message = encodeURIComponent(
    "Hola, me gustaría recibir información sobre sus productos y servicios."
  );

  return (
    <a
      href={`https://wa.me{phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5d]"
    >
      <MessageCircle className="h-6 w-6 fill-white" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
