import { Microscope, UserCheck, Heart, Users, MapPin } from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: <Microscope size={28} className="text-dental-blue" />,
      title: "Модерна апаратура",
      description:
        "Използваме последно поколение технологии за точна диагноза и ефективно лечение.",
    },
    {
      icon: <UserCheck size={28} className="text-dental-blue" />,
      title: "Индивидуален подход",
      description:
        "Всяко лечение е съобразено със специфичните нужди и желания на пациента.",
    },
    {
      icon: <Heart size={28} className="text-dental-blue" />,
      title: "Безболезнено лечение",
      description:
        "Прилагаме съвременни методи за обезболяване, за да се чувствате комфортно.",
    },
    {
      icon: <Users size={28} className="text-dental-blue" />,
      title: "Опитен екип",
      description:
        "Висококвалифицирани специалисти с дългогодишен опит в денталната медицина.",
    },
    {
      icon: <MapPin size={28} className="text-dental-blue" />,
      title: "Удобна локация",
      description:
        "Намираме се на комуникативно място в Красно село с лесен достъп.",
    },
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content Side */}
          <div
          >
            <h2 className="text-sm font-bold tracking-widest text-dental-blue uppercase mb-3">
              Предимства
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Защо да изберете Дентално студио 33?
            </h3>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Ние не просто лекуваме зъби, ние се грижим за вашето здраве и
              самочувствие. Нашата мисия е да ви осигурим спокойствие и
              увереност във всяка усмивка.
            </p>

            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-dental-light rounded-2xl flex items-center justify-center shadow-sm">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[800px]">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop"
                alt="Модерен дентален кабинет с усмихнат пациент"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dental-dark/80 via-transparent to-transparent"></div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-lg font-medium text-blue-100">
                  Фокус върху пациента
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
