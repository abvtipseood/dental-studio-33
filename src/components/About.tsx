import { CheckCircle2, Stethoscope, HeartPulse } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Stethoscope className="text-dental-blue" size={24} />,
      title: "Професионализъм",
      description:
        "Опитен екип, отдаден на вашето дентално здраве с внимание към всеки детайл.",
    },
    {
      icon: <HeartPulse className="text-dental-blue" size={24} />,
      title: "Персонална грижа",
      description:
        "Индивидуален подход към всеки пациент за максимален комфорт и спокойствие.",
    },
    {
      icon: <CheckCircle2 className="text-dental-blue" size={24} />,
      title: "Модерно оборудване",
      description:
        "Работим с най-новите технологии за прецизна диагностика и безболезнено лечение.",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image Side */}
          <div
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop"
                alt="Зъболекар в Дентално студио 33"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[240px]">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-dental-light rounded-full flex items-center justify-center text-dental-blue font-bold text-xl">
                  10+
                </div>
                <div className="font-bold text-gray-900 leading-tight">
                  Години
                  <br />
                  Опит
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Доказани специалисти в денталната медицина.
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div
          >
            <h2 className="text-sm font-bold tracking-widest text-dental-blue uppercase mb-3">
              За нас
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Вашето доверено дентално студио в Красно село
            </h3>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              В <strong>Дентално студио 33</strong> вярваме, че здравата усмивка
              е ключът към самочувствието и доброто качество на живот.
              Създадохме нашата клиника с една основна цел – да предложим
              безкомпромисно качество на лечение в спокойна и предразполагаща
              среда.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-dental-light rounded-xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center lg:justify-start">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 text-dental-blue font-semibold text-lg hover:text-dental-dark transition-colors group"
              >
                <span>Свържете се с нас</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
