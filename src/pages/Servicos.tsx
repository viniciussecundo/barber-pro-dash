import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useNavigate } from "react-router-dom";

export default function Servicos() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Serviços", active: true },
          ]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">Serviços</h1>
        <p className="text-muted-foreground mb-8">
          Gerencie os serviços oferecidos
        </p>

        <div className="text-center py-12">
          <i className="ri-scissors-line text-6xl text-muted-foreground mb-4"></i>
          <p className="text-muted-foreground">
            Funcionalidade em desenvolvimento
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
