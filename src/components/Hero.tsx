import { Calendar, ShieldCheck, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop"
          alt="Модерен дентален кабинет с усмихнат пациент"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent lg:from-white/90 lg:via-white/50 lg:to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dental-light text-dental-blue font-medium text-sm mb-6 border border-blue-100 shadow-sm"
          >
            <ShieldCheck size={16} />
            <span>Грижа без компромис</span>
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
          >
            Вашата усмивка е наш{" "}
            <span className="text-dental-blue">приоритет</span>
          </h1>

          <p
            className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-xl"
          >
            Открийте висококачествено зъболечение, модерна естетика и
            безболезнени процедури в сърцето на Красно село, София.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-dental-blue text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-dental-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Calendar size={20} />
              <span>Запази час</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
            >
              <span>Вижте услугите</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <div
            className="mt-12 flex items-center gap-6"
          >
            <div className="flex -space-x-3">
              <img
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                alt="Доволен пациент"
                referrerPolicy="no-referrer"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop"
                alt="Доволен пациент"
                referrerPolicy="no-referrer"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
                alt="Доволен пациент"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <span className="text-sm font-medium text-gray-600 mt-1">
                Доверие от стотици клиенти
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
