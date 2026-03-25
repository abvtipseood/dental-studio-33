import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2
            className="text-sm font-bold tracking-widest text-dental-blue uppercase mb-3"
          >
            Контакти
          </h2>
          <h3
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Свържете се с нас
          </h3>
          <p
            className="text-lg text-gray-600 leading-relaxed"
          >
            Имате въпроси или искате да запазите час? Ние сме на ваше
            разположение.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 h-full"
          >
            <h4 className="text-2xl font-bold text-gray-900 mb-8">
              Информация за контакт
            </h4>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dental-light rounded-xl flex items-center justify-center text-dental-blue flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Телефон</h5>
                  <a
                    href="tel:0887218305"
                    className="text-gray-600 hover:text-dental-blue transition-colors text-lg"
                  >
                    088 721 8305
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dental-light rounded-xl flex items-center justify-center text-dental-blue flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Локация</h5>
                  <p className="text-gray-600 text-lg">
                    кв. Красно село
                    <br />
                    София, България
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dental-light rounded-xl flex items-center justify-center text-dental-blue flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">
                    Работно време
                  </h5>
                  <p className="text-gray-600 text-lg">
                    Понеделник - Петък: 09:00 - 19:00
                    <br />
                    Събота: С предварително записване
                    <br />
                    Неделя: Почивен ден
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100"
          >
            <h4 className="text-2xl font-bold text-gray-900 mb-8">
              Изпратете запитване
            </h4>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Име и фамилия
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-dental-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Въведете вашето име"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Телефон за връзка
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-dental-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="088 123 4567"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Съобщение (по желание)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-dental-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                  placeholder="Как можем да ви помогнем?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-dental-blue text-white font-bold py-4 rounded-xl hover:bg-dental-dark transition-colors shadow-md hover:shadow-lg"
              >
                Изпрати запитване
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                С изпращането на формата се съгласявате с нашата политика за
                поверителност.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
