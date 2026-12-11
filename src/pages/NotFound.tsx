import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
          Erro 404
        </p>
        <h1 className="mb-3 text-4xl font-bold text-deep-blue tracking-tight">
          Página não encontrada
        </h1>
        <p className="mb-8 text-base text-muted-foreground">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <Button variant="cta" size="lg" asChild>
          <Link to="/">
            <ArrowLeft className="w-4 h-4" />
            Voltar para o início
          </Link>
        </Button>
      </div>
    </main>
  );
};

export default NotFound;
