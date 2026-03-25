import { Facebook, Instagram } from "lucide-react";
import { TbDental } from "react-icons/tb";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-10 md:py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link
              to="/#home"
              className="flex items-center gap-2 mb-6 group inline-flex"
            >
              <div className="w-10 h-10 rounded-xl bg-dental-blue text-white flex items-center justify-center font-bold text-xl shadow-md">
                <TbDental size={24} />
              </div>
              <div className="flex flex-col font-montserrat">
                <span className="font-bold text-lg leading-tight text-white tracking-tight">
                  ДЕНТАЛНО СТУДИО 33
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-400">
                  Красно село
                </span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Модерна дентална клиника в София, предлагаща висококачествено
              зъболечение и естетика с индивидуален подход към всеки пациент.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-dental-blue hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-dental-blue hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4 md:mb-6">Бързи връзки</h4>
            <ul className="space-y-2 md:space-y-4">
              <li>
                <Link
                  to="/#home"
                  className="hover:text-dental-blue transition-colors"
                >
                  Начало
                </Link>
              </li>
              <li>
                <Link
                  to="/#about"
                  className="hover:text-dental-blue transition-colors"
                >
                  За нас
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="hover:text-dental-blue transition-colors"
                >
                  Услуги
                </Link>
              </li>
              <li>
                <Link
                  to="/#why-us"
                  className="hover:text-dental-blue transition-colors"
                >
                  Предимства
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="hover:text-dental-blue transition-colors"
                >
                  Контакти
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4 md:mb-6">Услуги</h4>
            <ul className="space-y-2 md:space-y-4">
              <li>
                <Link
                  to="/uslugi/lechenie-na-karies"
                  className="hover:text-dental-blue transition-colors"
                >
                  Лечение на кариес
                </Link>
              </li>
              <li>
                <Link
                  to="/uslugi/pochistvane-na-zaben-kamak"
                  className="hover:text-dental-blue transition-colors"
                >
                  Почистване на зъбен камък
                </Link>
              </li>
              <li>
                <Link
                  to="/uslugi/estetichni-plombi"
                  className="hover:text-dental-blue transition-colors"
                >
                  Естетични пломби
                </Link>
              </li>
              <li>
                <Link
                  to="/uslugi/endodontia"
                  className="hover:text-dental-blue transition-colors"
                >
                  Ендодонтия
                </Link>
              </li>
              <li>
                <Link
                  to="/uslugi/izbelvane-na-zabi"
                  className="hover:text-dental-blue transition-colors"
                >
                  Избелване на зъби
                </Link>
              </li>
              <li>
                <Link
                  to="/uslugi/faseti-i-bonding"
                  className="hover:text-dental-blue transition-colors"
                >
                  Фасети и бондинг
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4 md:mb-6">Контакти</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-gray-400">Тел:</span>
                <a
                  href="tel:0887218305"
                  className="hover:text-dental-blue transition-colors text-white font-medium"
                >
                  088 721 8305
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400">Адрес:</span>
                <span>
                  кв. Красно село
                  <br />
                  София, България
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col lg:flex-row justify-between items-center gap-6 text-sm text-gray-500 text-center lg:text-left">
          <div className="flex flex-col gap-2">
            <p>&copy; {currentYear} Дентално студио 33. Всички права запазени.</p>
            <p>
              Изработено от{" "}
              <a
                href="https://www.estudio.bg/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors font-medium underline underline-offset-2"
              >
                estudio.bg
              </a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
            <a href="#" className="hover:text-white transition-colors">
              Политика за поверителност
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Условия за ползване
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
