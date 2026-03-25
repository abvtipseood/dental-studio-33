import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { TbDental } from "react-icons/tb";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.getElementById(location.hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const navLinks = [
    { name: "Начало", href: "/#home" },
    { name: "За нас", href: "/#about" },
    { 
      name: "Услуги", 
      href: "/#services",
      dropdown: [
        { name: "Лечение на кариес", href: "/uslugi/lechenie-na-karies" },
        { name: "Почистване на зъбен камък", href: "/uslugi/pochistvane-na-zaben-kamak" },
        { name: "Естетични пломби", href: "/uslugi/estetichni-plombi" },
        { name: "Ендодонтия", href: "/uslugi/endodontia" },
        { name: "Избелване на зъби", href: "/uslugi/izbelvane-na-zabi" },
        { name: "Фасети и бондинг", href: "/uslugi/faseti-i-bonding" },
      ]
    },
    { name: "Предимства", href: "/#why-us" },
    { name: "Контакти", href: "/#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-sm ${
        isScrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-dental-blue text-white flex items-center justify-center font-bold text-xl shadow-md group-hover:shadow-lg transition-all">
              <TbDental size={24} />
            </div>
            <div className="flex flex-col font-montserrat">
              <span className="font-bold text-lg leading-tight text-gray-900 tracking-tight">
                ДЕНТАЛНО СТУДИО 33
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-dental-blue">
                Красно село
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group" ref={link.dropdown ? dropdownRef : null}>
                {link.dropdown ? (
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="flex items-center gap-1 text-sm font-medium hover:text-dental-blue transition-colors text-gray-600 focus:outline-none"
                  >
                    {link.name}
                    <ChevronDown size={16} className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    className="text-sm font-medium hover:text-dental-blue transition-colors text-gray-600"
                  >
                    {link.name}
                  </Link>
                )}
                
                {/* Desktop Dropdown */}
                {link.dropdown && isServicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 flex flex-col z-50">
                    <Link
                      to={link.href}
                      className="px-4 py-2 text-sm text-dental-blue font-medium hover:bg-dental-light transition-colors border-b border-gray-50 mb-1"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      Всички услуги
                    </Link>
                    {link.dropdown.map((sublink) => (
                      <Link
                        key={sublink.name}
                        to={sublink.href}
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-dental-light hover:text-dental-blue transition-colors"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {sublink.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href="tel:0887218305"
              className="flex items-center gap-2 bg-dental-blue text-white px-5 py-2.5 rounded-full font-medium hover:bg-dental-dark transition-colors shadow-sm hover:shadow-md"
            >
              <Phone size={16} />
              <span>088 721 8305</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col gap-2 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.name} className="flex flex-col">
              {link.dropdown ? (
                <>
                  <button
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className="flex items-center justify-between text-gray-800 font-medium py-3 px-4 rounded-lg hover:bg-dental-light w-full text-left"
                  >
                    {link.name}
                    <ChevronDown size={18} className={`transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isMobileServicesOpen && (
                    <div className="flex flex-col pl-4 pr-2 py-2 gap-1 bg-gray-50 rounded-lg mt-1">
                      <Link
                        to={link.href}
                        className="text-dental-blue font-medium py-2 px-4 rounded-lg hover:bg-dental-light"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Всички услуги
                      </Link>
                      {link.dropdown.map((sublink) => (
                        <Link
                          key={sublink.name}
                          to={sublink.href}
                          className="text-gray-600 py-2 px-4 rounded-lg hover:bg-dental-light hover:text-dental-blue"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={link.href}
                  className="text-gray-800 font-medium py-3 px-4 rounded-lg hover:bg-dental-light"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
          <a
            href="tel:0887218305"
            className="flex items-center justify-center gap-2 bg-dental-blue text-white px-5 py-3 rounded-xl font-medium mt-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Phone size={18} />
            <span>088 721 8305</span>
          </a>
        </div>
      )}
    </header>
  );
}
