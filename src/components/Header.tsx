import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoWebsol from "@/assets/logo-websol.png";
import { buildWhatsAppUrl, openExternalUrl } from "@/constants/company";

const navItems = [
  { name: "Início", href: "#inicio" },
  { name: "Eventos", href: "#eventos" },
  { name: "Projetos", href: "#projetos" },
  { name: "Simulador", href: "#simulador" },
  { name: "Atendimento", href: "#areas" },
  { name: "Diferenciais", href: "#diferenciais" },
  { name: "Contato", href: "#contato" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleQuickQuote = () => {
    setIsMobileMenuOpen(false);
    openExternalUrl(
      buildWhatsAppUrl(
        "Olá Websol! Gostaria de solicitar um orçamento rápido de energia solar."
      )
    );
  };

  const hasSolidBg = isScrolled || isMobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hasSolidBg
          ? "bg-white/95 backdrop-blur-md border-b border-border/80 shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Logo: toda branca no topo transparente e original ao rolar */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#inicio");
          }}
          className="relative flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          aria-label="Websol Energia Solar - Ir para o início"
        >
          <img
            src={logoWebsol}
            alt=""
            aria-hidden="true"
            className="h-12 w-auto object-contain opacity-0"
          />
          <img
            src={logoWebsol}
            alt="Websol Energia Solar"
            className={`absolute left-0 top-1/2 -translate-y-1/2 h-20 sm:h-24 w-auto max-w-none object-contain transition-all duration-300 group-hover:scale-105 ${
              hasSolidBg ? "" : "brightness-0 invert"
            }`}
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-7"
          aria-label="Navegação principal"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                hasSolidBg
                  ? "text-deep-blue hover:text-primary"
                  : "text-white hover:text-accent drop-shadow-sm"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CTA Button -> Direto para o WhatsApp */}
        <div className="hidden lg:block shrink-0">
          <Button variant="cta" onClick={handleQuickQuote}>
            Orçamento Rápido
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`lg:hidden p-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            hasSolidBg
              ? "text-deep-blue hover:bg-muted"
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg transition-all duration-200 overflow-hidden ${
          isMobileMenuOpen
            ? "max-h-[540px] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav
          className="container mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          aria-label="Navegação mobile"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className="text-deep-blue font-medium py-2.5 px-2 rounded-md hover:bg-muted hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
          <Button
            variant="cta"
            className="mt-3 w-full"
            onClick={handleQuickQuote}
          >
            Orçamento Rápido
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
