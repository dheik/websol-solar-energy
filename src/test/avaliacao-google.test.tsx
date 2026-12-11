import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import AvaliacaoGoogle from "@/components/AvaliacaoGoogle";
import Hero from "@/components/Hero";
import Index from "@/pages/Index";
import { COMPANY } from "@/constants/company";

// Mock ResizeObserver utilizado pelo Radix Slider e Embla Carousel em jsdom
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("ResizeObserver", ResizeObserverMock);

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);

describe("AvaliacaoGoogle", () => {
  it("renderiza link direto para avaliação no Google com atributos de segurança", () => {
    render(<AvaliacaoGoogle />);

    const ctaLink = screen.getByRole("link", { name: /avaliar no google/i });
    expect(ctaLink).toHaveAttribute("href", COMPANY.googleReviewUrl);
    expect(ctaLink).toHaveAttribute("target", "_blank");
    expect(ctaLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renderiza o QR Code em SVG com título acessível", () => {
    render(<AvaliacaoGoogle />);

    expect(
      screen.getByTitle(/qr code para avaliar a websol no google/i)
    ).toBeInTheDocument();
  });

  it("copia o link de avaliação ao clicar no botão Copiar link", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(<AvaliacaoGoogle />);

    const copyButton = screen.getByRole("button", { name: /copiar link/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(COMPANY.googleReviewUrl);
      expect(screen.getByText(/link copiado/i)).toBeInTheDocument();
    });
  });

  it("exibe o Perfil Oficial no Google integrado dentro da seção Início (Hero)", () => {
    const { container } = render(<Hero />);
    const heroSection = container.querySelector("#inicio") as HTMLElement;

    expect(heroSection).toBeInTheDocument();
    expect(
      within(heroSection).getByText(/perfil oficial no google/i)
    ).toBeInTheDocument();
  });

  it("posiciona Portfólio, Simulador, Cobertura e Diferenciais na ordem correta", () => {
    const { container } = render(<Index />);
    const sections = Array.from(
      container.querySelectorAll("main > section")
    ).map((el) => el.id);

    const projetosIdx = sections.indexOf("projetos");
    const simuladorIdx = sections.indexOf("simulador");
    const areasIdx = sections.indexOf("areas");
    const diferenciaisIdx = sections.indexOf("diferenciais");

    expect(projetosIdx).toBeGreaterThan(-1);
    expect(areasIdx).toBeGreaterThan(-1);
    expect(diferenciaisIdx).toBeGreaterThan(-1);
    expect(projetosIdx).toBeLessThan(simuladorIdx);
    expect(simuladorIdx).toBeLessThan(areasIdx);
    expect(areasIdx).toBeLessThan(diferenciaisIdx);
  });

  it("direciona 'Orçamento Rápido' e 'Simular meu projeto' diretamente para o WhatsApp", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);

    render(<Index />);

    const quickQuoteButtons = screen.getAllByRole("button", {
      name: /orçamento rápido/i,
    });
    fireEvent.click(quickQuoteButtons[0]);

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining(`https://wa.me/${COMPANY.whatsappNumber}`),
      "_blank",
      "noopener,noreferrer"
    );

    openSpy.mockClear();

    const simulateProjectButton = screen.getByRole("button", {
      name: /simular meu projeto/i,
    });
    fireEvent.click(simulateProjectButton);

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining(`https://wa.me/${COMPANY.whatsappNumber}`),
      "_blank",
      "noopener,noreferrer"
    );

    openSpy.mockRestore();
  });

  it("abre a foto ampliada ao clicar em um projeto e permite navegar entre as fotos", () => {
    render(<Index />);

    const openProjectBtn = screen.getByRole("button", {
      name: /ampliar foto do projeto supermercado belinelli/i,
    });
    fireEvent.click(openProjectBtn);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/foto 1 de 12/i)).toBeInTheDocument();
    expect(
      within(dialog).getByText("Supermercado Belinelli")
    ).toBeInTheDocument();

    const nextPhotoBtn = within(dialog).getByRole("button", {
      name: /próxima foto/i,
    });
    fireEvent.click(nextPhotoBtn);

    expect(within(dialog).getByText(/foto 2 de 12/i)).toBeInTheDocument();
    expect(within(dialog).getByText("Clínica Margonar")).toBeInTheDocument();

    const closeBtn = within(dialog).getByRole("button", {
      name: /fechar visualização ampliada/i,
    });
    fireEvent.click(closeBtn);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("permite pesquisar qualquer cidade de SP ou de outro estado e enviar orçamento pelo WhatsApp", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Index />);

    // Garante que o mapa antigo foi removido
    expect(
      screen.queryByRole("img", {
        name: /mapa do estado de são paulo/i,
      })
    ).not.toBeInTheDocument();

    // 1. Escolhe uma cidade de SP pelo buscador (ex: Campinas)
    const cityInput = screen.getByLabelText(/^cidade$/i);
    fireEvent.focus(cityInput);
    fireEvent.change(cityInput, { target: { value: "Campinas" } });

    const campinasOption = screen.getByRole("option", { name: /^campinas$/i });
    fireEvent.click(campinasOption);

    expect(
      screen.getByRole("button", { name: /orçamento para campinas - sp/i })
    ).toBeInTheDocument();

    // 2. Seleciona outro estado (ex: PR -> Curitiba) e envia orçamento
    const stateSelect = screen.getByLabelText(/estado \(uf\)/i);
    fireEvent.change(stateSelect, { target: { value: "PR" } });
    fireEvent.change(cityInput, { target: { value: "Curitiba" } });

    const curitibaQuoteBtn = screen.getByRole("button", {
      name: /orçamento para curitiba - pr/i,
    });
    expect(curitibaQuoteBtn).toBeInTheDocument();

    fireEvent.click(curitibaQuoteBtn);
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent("Curitiba - PR")),
      "_blank",
      "noopener,noreferrer"
    );

    openSpy.mockRestore();
  });
});
