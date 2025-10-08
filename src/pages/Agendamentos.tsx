import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useNavigate } from "react-router-dom";

export default function Agendamentos() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Agendamentos", active: true },
          ]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">Agendamentos</h1>
        <p className="text-muted-foreground mb-8">
          Gerencie todos os seus agendamentos
        </p>

        <div className="text-center py-12">
          <i className="ri-calendar-line text-6xl text-muted-foreground mb-4"></i>
          <p className="text-muted-foreground">
            Funcionalidade em desenvolvimento
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
