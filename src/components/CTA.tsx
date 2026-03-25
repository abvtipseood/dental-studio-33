import { PhoneCall } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-dental-blue relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
        >
          Готови ли сте за по-здрава и красива усмивка?
        </h2>

        <p
          className="text-xl text-blue-100 mb-10 leading-relaxed"
        >
          Запишете своя час за консултация днес. Нашият екип ви очаква!
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="tel:0887218305"
            className="inline-flex items-center justify-center gap-3 bg-white text-dental-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto"
          >
            <PhoneCall size={24} />
            <span>Обади се сега</span>
          </a>
          <span className="text-white font-medium text-2xl">088 721 8305</span>
        </div>
      </div>
    </section>
  );
}
