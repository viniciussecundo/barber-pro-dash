import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { AlertCard } from "@/components/ui/alert-card";
import { useNavigate } from "react-router-dom";

export default function UIKit() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Componentes" },
            { label: "UI Kit", active: true },
          ]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">UI Kit</h1>
        <p className="text-muted-foreground mb-8">
          Biblioteca completa de componentes de interface
        </p>

        <div className="space-y-4">
          <AlertCard variant="success" title="Sucesso!">
            Operação realizada com sucesso!
          </AlertCard>

          <AlertCard variant="error" title="Erro">
            Ocorreu um erro ao processar a solicitação.
          </AlertCard>

          <AlertCard variant="warning" title="Atenção">
            Esta ação não pode ser desfeita.
          </AlertCard>

          <AlertCard variant="info">
            Informação importante para o usuário.
          </AlertCard>
        </div>
      </div>
    </AppLayout>
  );
}
