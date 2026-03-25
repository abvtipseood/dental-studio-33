import { Phone } from "lucide-react";

export default function FloatingPhone() {
  return (
    <a
      href="tel:0887218305"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-dental-blue text-white rounded-full shadow-lg md:hidden animate-pulse-5s"
      aria-label="Обадете се сега"
    >
      <Phone size={24} />
    </a>
  );
}
