import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Sparkles,
  Activity,
  Syringe,
  Smile,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Services() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };
  const services = [
    {
      title: "Лечение на кариес",
      description:
        "Безболезнено и прецизно отстраняване на кариеси с висококачествени материали за дълготраен резултат.",
      icon: <Activity size={32} className="text-dental-blue" />,
      href: "/uslugi/lechenie-na-karies",
    },
    {
      title: "Почистване на зъбен камък",
      description:
        "Професионална орална хигиена с ултразвук и AirFlow за здрави венци и свеж дъх.",
      icon: <Sparkles size={32} className="text-dental-blue" />,
      href: "/uslugi/pochistvane-na-zaben-kamak",
    },
    {
      title: "Естетични пломби",
      description:
        "Възстановяване на зъбите с фотополимери от най-висок клас, неразличими от естествения зъб.",
      icon: <Shield size={32} className="text-dental-blue" />,
      href: "/uslugi/estetichni-plombi",
    },
    {
      title: "Ендодонтия",
      description:
        "Съвременно кореново лечение за спасяване на силно увредени зъби с минимален дискомфорт.",
      icon: <Syringe size={32} className="text-dental-blue" />,
      href: "/uslugi/endodontia",
    },
    {
      title: "Избелване на зъби",
      description:
        "Безопасни и ефективни процедури за блестящо бяла усмивка в кабинета или у дома.",
      icon: <Smile size={32} className="text-dental-blue" />,
      href: "/uslugi/izbelvane-na-zabi",
    },
    {
      title: "Фасети и бондинг",
      description:
        "Пълна промяна на усмивката чрез минимално инвазивни естетични корекции на формата и цвета.",
      icon: <Layers size={32} className="text-dental-blue" />,
      href: "/uslugi/faseti-i-bonding",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2
            className="text-sm font-bold tracking-widest text-dental-blue uppercase mb-3"
          >
            Услуги
          </h2>
          <h3
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Комплексна дентална грижа
          </h3>
          <p
            className="text-lg text-gray-600 leading-relaxed"
          >
            Предлагаме широк спектър от стоматологични услуги, съобразени с
            най-високите стандарти в денталната медицина.
          </p>
        </div>

        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 pt-4 hide-scrollbar md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:snap-none md:pb-0"
          >
            {services.map((service, index) => (
              <Link
                to={service.href}
                key={index}
                className="bg-white rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 group w-full flex-none snap-center md:snap-align-none block"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-dental-light rounded-2xl flex items-center justify-center mb-5 md:mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 group-hover:text-dental-blue transition-colors">
                  {service.title}
                </h4>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>

          {/* Mobile Navigation Arrows */}
          <div className="flex justify-center items-center gap-4 mt-4 md:hidden">
            <button
              onClick={() => scroll("left")}
              className="bg-white/70 hover:bg-white/90 backdrop-blur-md text-dental-blue p-3 rounded-full shadow-sm border border-gray-100 transition-all"
              aria-label="Предишна услуга"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button
              onClick={() => scroll("right")}
              className="bg-white/70 hover:bg-white/90 backdrop-blur-md text-dental-blue p-3 rounded-full shadow-sm border border-gray-100 transition-all"
              aria-label="Следваща услуга"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
