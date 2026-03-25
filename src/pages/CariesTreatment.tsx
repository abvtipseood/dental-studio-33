import { CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function CariesTreatment() {
  return (
    <main className="pt-24 pb-16">
      <div className="bg-dental-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-dental-dark mb-6 font-montserrat">
            Безболезнено лечение на кариес
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl">
            Бързо, безболезнено и ефективно лечение на зъбен кариес с най-съвременни материали и технологии.
          </p>
          <div className="mt-8">
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 bg-dental-blue text-white px-8 py-4 rounded-full font-bold hover:bg-dental-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Calendar size={20} />
              <span>Запази час</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">
              Спрете развитието на кариеса навреме
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Зъбният кариес е едно от най-честите заболявания. Ако не се лекува навреме, той може да прогресира в дълбочина, засягайки нерва на зъба и водейки до силна болка и необходимост от по-сложно и скъпо ендодонтско лечение.
            </p>
            <ul className="space-y-4">
              {[
                "Предотвратява усложнения и болка",
                "Запазва естествената структура на зъба",
                "Спестява време и средства в дългосрочен план",
                "Възстановява естетиката и функцията на зъба"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-dental-blue shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Лечение на кариес" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
