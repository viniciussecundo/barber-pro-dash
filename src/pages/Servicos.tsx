import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useServices } from "@/hooks/useServices";
import { useNavigate } from "react-router-dom";

export default function Servicos() {
  const navigate = useNavigate();
  const { data: services, isLoading } = useServices();

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Serviços", active: true },
          ]}
          className="mb-8"
        />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Serviços</h1>
          <p className="text-muted-foreground">
            Serviços oferecidos pela barbearia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <Card className="p-12 text-center col-span-full">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
            </Card>
          ) : services && services.length > 0 ? (
            services.map((service) => (
              <Card key={service.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <i className="ri-scissors-line text-primary text-xl"></i>
                  </div>
                  <Badge>Ativo</Badge>
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-sm text-muted-foreground">Duração</p>
                    <p className="font-semibold">{service.duration} min</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Preço</p>
                    <p className="text-2xl font-bold text-primary">R$ {service.price.toFixed(2)}</p>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center col-span-full">
              <i className="ri-scissors-line text-6xl text-muted-foreground mb-4"></i>
              <p className="text-muted-foreground">Nenhum serviço cadastrado</p>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
