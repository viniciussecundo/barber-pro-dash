import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { useNavigate } from "react-router-dom";

export default function Agenda() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Agenda", active: true },
          ]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">Agenda</h1>
        <p className="text-muted-foreground mb-8">
          Visualize e organize sua agenda
        </p>

        <div className="text-center py-12">
          <i className="ri-calendar-check-line text-6xl text-muted-foreground mb-4"></i>
          <p className="text-muted-foreground">
            Funcionalidade em desenvolvimento
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
