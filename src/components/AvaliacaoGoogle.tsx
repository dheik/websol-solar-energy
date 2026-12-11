import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Star, ExternalLink, Copy, Check, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/constants/company";

const GoogleIcon = () => (
  <svg
    className="w-5 h-5 shrink-0"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const AvaliacaoGoogle = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.googleReviewUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      id="avaliacoes"
      aria-label="Perfil Oficial da Websol no Google"
      className="w-full max-w-md lg:max-w-none mx-auto bg-white/95 backdrop-blur-md text-deep-blue rounded-2xl border border-white/30 shadow-2xl p-5 sm:p-7"
    >
      {/* Cabeçalho do card */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-border">
        <div className="inline-flex items-center gap-2">
          <GoogleIcon />
          <span className="uppercase tracking-wider text-[11px] sm:text-xs font-semibold text-muted-foreground">
            Perfil Oficial no Google
          </span>
        </div>

        <div
          className="flex items-center gap-0.5"
          aria-label="5 estrelas no Google"
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      {/* Título e descrição */}
      <h2 className="text-xl sm:text-2xl font-bold text-deep-blue tracking-tight mb-2">
        Sua opinião fortalece a <span className="text-primary">Websol</span>
      </h2>
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">
        Já é nosso cliente? Avalie nosso atendimento e instalação pelo link ou
        escaneando o QR Code abaixo.
      </p>

      {/* Bloco QR Code */}
      <div className="bg-muted/60 border border-border rounded-xl p-4 mb-5 flex flex-col items-center text-center">
        <div className="bg-white p-3 rounded-lg border border-border shadow-sm mb-3">
          <QRCodeSVG
            value={COMPANY.googleReviewUrl}
            size={152}
            level="M"
            bgColor="#ffffff"
            fgColor="#194066"
            title="QR Code para avaliar a Websol no Google"
            className="w-32 h-32 sm:w-36 sm:h-36 max-w-full h-auto"
          />
        </div>

        <div className="flex items-center gap-1.5 text-deep-blue font-semibold text-xs sm:text-sm mb-1">
          <Smartphone className="w-4 h-4 text-primary shrink-0" />
          <span>Aponte a câmera do celular</span>
        </div>

        <a
          href={COMPANY.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-primary hover:underline break-all"
        >
          g.page/r/Cfkfj8vlB-bPECE/review
        </a>
      </div>

      {/* Botões de ação */}
      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
        <Button variant="cta" size="default" className="flex-1 h-11" asChild>
          <a
            href={COMPANY.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Avaliar no Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="default"
          onClick={handleCopyLink}
          className="flex-1 h-11 border-border text-deep-blue hover:bg-muted hover:text-deep-blue"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-primary" />
              Link copiado
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copiar link
            </>
          )}
        </Button>
      </div>
    </aside>
  );
};

export default AvaliacaoGoogle;
