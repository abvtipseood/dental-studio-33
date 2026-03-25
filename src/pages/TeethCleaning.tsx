import { CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function TeethCleaning() {
  return (
    <main className="pt-24 pb-16">
      <div className="bg-dental-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-dental-dark mb-6 font-montserrat">
            Професионално почистване на зъбен камък
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl">
            Професионална орална хигиена за здрави венци и блестяща усмивка.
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
              Здрави венци и перфектна орална хигиена
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Дори при отлична домашна хигиена, плаката се натрупва и минерализира, превръщайки се в зъбен камък. Той не може да бъде премахнат с обикновена четка и паста и е основна причина за възпаление на венците (гингивит) и пародонтит.
            </p>
            <ul className="space-y-4">
              {[
                "Ултразвуково премахване на твърди отлагания",
                "AirFlow полиране за премахване на петна",
                "Превенция на пародонтални заболявания",
                "Освежаване на дъха и подобряване на естетиката"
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
              src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Почистване на зъбен камък" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
