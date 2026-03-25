import { CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function TeethWhitening() {
  return (
    <main className="pt-24 pb-16">
      <div className="bg-dental-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-dental-dark mb-6 font-montserrat">
            Професионално избелване на зъби
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl">
            Безопасно и ефективно възстановяване на белотата на вашите зъби с професионални системи.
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
              Постигнете мечтаната блестяща усмивка
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              С течение на времето зъбите потъмняват от консумацията на кафе, чай, вино, тютюнопушене и други фактори. Професионалното избелване е сигурен и бърз начин да възвърнете блясъка на вашата усмивка, без да увреждате емайла.
            </p>
            <ul className="space-y-4">
              {[
                "Бързи и видими резултати",
                "Безопасно за зъбния емайл",
                "Дълготраен ефект при правилна поддръжка",
                "Повишава самочувствието и увереността"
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
              src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Избелване на зъби" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
