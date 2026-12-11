import { Mail, Phone, MapPin, Instagram, Linkedin, User, Star } from "lucide-react";
import logoWebsol from "@/assets/logo-websol.png";
import { COMPANY } from "@/constants/company";

const quickLinks = [
  { name: "Início", href: "#inicio" },
  { name: "Eventos", href: "#eventos" },
  { name: "Projetos", href: "#projetos" },
  { name: "Simulador", href: "#simulador" },
  { name: "Áreas de Atendimento", href: "#areas" },
  { name: "Diferenciais", href: "#diferenciais" },
  { name: "Avaliações no Google", href: "#avaliacoes" },
];

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contato" className="bg-deep-blue pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Logo & Description */}
          <div className="min-w-0">
            <div className="mb-4">
              <img
                src={logoWebsol}
                alt="Websol Energia Solar"
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Transformando a energia do sol em economia real. Soluções
              completas em energia solar para residências, comércios e
              propriedades rurais.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Websol"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn da Websol"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={COMPANY.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Avaliar a Websol no Google"
                title="Avalie a Websol no Google"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-accent transition-colors"
              >
                <Star className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h4 className="text-white font-semibold text-base mb-5">
              Links Rápidos
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="min-w-0">
            <h4 className="text-white font-semibold text-base mb-5">
              Serviços
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Energia Solar Residencial</li>
              <li>Energia Solar Comercial</li>
              <li>Energia Solar Rural</li>
              <li>Manutenção Preventiva</li>
              <li>Monitoramento via App</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0">
            <h4 className="text-white font-semibold text-base mb-5">
              Contato
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="break-words">{COMPANY.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <User className="w-4 h-4 text-primary shrink-0" />
                <span>{COMPANY.responsible}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © {new Date().getFullYear()} {COMPANY.name}. Todos os direitos
              reservados.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-white/50 text-xs sm:text-sm">
              <span>Instaladores Certificados</span>
              <span aria-hidden="true">·</span>
              <span>Equipamentos Homologados INMETRO</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
