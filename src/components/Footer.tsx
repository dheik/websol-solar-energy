import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, User } from "lucide-react";
import logoWebsol from "@/assets/logo-websol.png";

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contato" className="bg-deep-blue pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src={logoWebsol}
                alt="Websol"
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Transformando a energia do sol em economia para você.
              Soluções completas em energia solar para residências e empresas.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/paulogarcia26588/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/paulo-garcia-b7b1b73a/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {[
                { name: "Início", href: "#inicio" },
                { name: "Simulador", href: "#simulador" },
                { name: "Projetos", href: "#projetos" },
                { name: "Áreas de Atendimento", href: "#areas" },
              ].map((link) => (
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
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Serviços</h4>
            <ul className="space-y-3 text-white/70">
              <li>Energia Solar Residencial</li>
              <li>Energia Solar Comercial</li>
              <li>Energia Solar Rural</li>
              <li>Manutenção Preventiva</li>
              <li>Monitoramento</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>Av. João Baptista Raia, 366 - Araraquara - SP</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-primary" />
                <span>(16) 99101-6887</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-primary" />
                <span>contato@websol.com.br</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <User className="w-5 h-5 text-primary" />
                <span>Paulo Campos Garcia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Websol Energia Solar. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span>Instaladores Certificados</span>
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>Equipamentos Homologados</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
