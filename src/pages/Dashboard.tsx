import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { Card } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="p-8">
        <BreadcrumbNav
          items={[{ label: "Dashboard", active: true }]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground mb-8">
          Visão geral do seu negócio
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Agendamentos Hoje
                </p>
                <p className="text-3xl font-bold text-foreground">12</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-calendar-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Clientes Ativos
                </p>
                <p className="text-3xl font-bold text-foreground">248</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Receita Mensal
                </p>
                <p className="text-3xl font-bold text-foreground">R$ 8.5k</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-money-dollar-circle-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Serviços Ativos
                </p>
                <p className="text-3xl font-bold text-foreground">8</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-scissors-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
