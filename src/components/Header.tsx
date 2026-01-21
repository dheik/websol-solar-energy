import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoWebsol from "@/assets/logo-websol.png";

const navItems = [
  { name: "Início", href: "#inicio" },
  { name: "Simulador", href: "#simulador" },
  { name: "Projetos", href: "#projetos" },
  { name: "Áreas de Atendimento", href: "#areas" },
  { name: "Contato", href: "#contato" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "glass shadow-lg py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#inicio");
          }}
          className="flex items-center gap-2 group relative"
        >
          {/* Ghost image for layout spacing */}
          <img
            src={logoWebsol}
            alt="Websol"
            className="h-12 w-auto object-contain opacity-0"
          />
          {/* Actual visible larger logo */}
          <img
            src={logoWebsol}
            alt="Websol"
            className="absolute left-0 top-1/2 -translate-y-1/2 h-20 w-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={`font-medium transition-colors duration-300 hover:text-primary ${isScrolled ? "text-deep-blue" : "text-white"
                }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Button
            variant="cta"
            onClick={() => scrollToSection("#simulador")}
          >
            Orçamento Rápido
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-deep-blue" : "text-white"} size={28} />
          ) : (
            <Menu className={isScrolled ? "text-deep-blue" : "text-white"} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 glass shadow-xl transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <nav className="container mx-auto py-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className="text-deep-blue font-medium py-2 hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
          <Button
            variant="cta"
            className="mt-2"
            onClick={() => scrollToSection("#simulador")}
          >
            Orçamento Rápido
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
