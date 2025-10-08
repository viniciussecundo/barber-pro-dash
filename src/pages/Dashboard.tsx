import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppointments } from "@/hooks/useAppointments";
import { useClients } from "@/hooks/useClients";
import { useServices } from "@/hooks/useServices";
import { format, startOfMonth, endOfMonth, isToday, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function Dashboard() {
  const today = format(new Date(), "yyyy-MM-dd");
  const { data: todayAppointments } = useAppointments(today);
  const { data: allAppointments } = useAppointments();
  const { data: clients } = useClients();
  const { data: services } = useServices();

  // Estatísticas
  const confirmedToday = todayAppointments?.filter(a => a.status === "confirmed").length || 0;
  const pendingToday = todayAppointments?.filter(a => a.status === "pending").length || 0;
  const totalToday = todayAppointments?.length || 0;

  // Receita do mês atual
  const startMonth = format(startOfMonth(new Date()), "yyyy-MM-dd");
  const endMonth = format(endOfMonth(new Date()), "yyyy-MM-dd");
  const monthlyRevenue = allAppointments
    ?.filter(a => 
      a.appointment_date >= startMonth && 
      a.appointment_date <= endMonth &&
      a.status === "completed"
    )
    .reduce((sum, a) => sum + Number(a.services.price), 0) || 0;

  // Próximos agendamentos (próximos 7 dias)
  const nextWeek = format(addDays(new Date(), 7), "yyyy-MM-dd");
  const upcomingAppointments = allAppointments
    ?.filter(a => 
      a.appointment_date > today && 
      a.appointment_date <= nextWeek &&
      a.status !== "cancelled"
    )
    .slice(0, 5) || [];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "secondary",
      confirmed: "default",
      cancelled: "destructive",
      completed: "outline",
    };
    const labels: Record<string, string> = {
      pending: "Pendente",
      confirmed: "Confirmado",
      cancelled: "Cancelado",
      completed: "Concluído",
    };
    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <BreadcrumbNav
          items={[{ label: "Dashboard", active: true }]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground mb-8">
          Visão geral do seu negócio
        </p>

        {/* Cards de Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Agendamentos Hoje
                </p>
                <p className="text-3xl font-bold text-foreground">{totalToday}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {confirmedToday} confirmados, {pendingToday} pendentes
                </p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-calendar-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>

          <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Clientes Ativos
                </p>
                <p className="text-3xl font-bold text-foreground">{clients?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>

          <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Receita Mensal
                </p>
                <p className="text-3xl font-bold text-foreground">
                  R$ {monthlyRevenue.toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-money-dollar-circle-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>

          <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Serviços Ativos
                </p>
                <p className="text-3xl font-bold text-foreground">{services?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="ri-scissors-line text-primary text-xl"></i>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Agendamentos de Hoje */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Agendamentos de Hoje</h2>
              <Badge>{totalToday}</Badge>
            </div>

            <div className="space-y-3">
              {todayAppointments && todayAppointments.length > 0 ? (
                todayAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{apt.clients.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.services.name} • {apt.appointment_time}
                      </p>
                    </div>
                    {getStatusBadge(apt.status)}
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <i className="ri-calendar-line text-4xl mb-2"></i>
                  <p>Nenhum agendamento para hoje</p>
                </div>
              )}
            </div>
          </Card>

          {/* Próximos Agendamentos */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Próximos 7 Dias</h2>
              <Badge variant="secondary">{upcomingAppointments.length}</Badge>
            </div>

            <div className="space-y-3">
              {upcomingAppointments.length > 0 ? (
                upcomingAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{apt.clients.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.services.name} • {format(new Date(apt.appointment_date), "dd/MM", { locale: ptBR })} às {apt.appointment_time}
                      </p>
                    </div>
                    {getStatusBadge(apt.status)}
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <i className="ri-calendar-check-line text-4xl mb-2"></i>
                  <p>Nenhum agendamento futuro</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
