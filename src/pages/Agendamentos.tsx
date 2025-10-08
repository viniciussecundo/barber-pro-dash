import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AppointmentModal } from "@/components/appointments/AppointmentModal";
import { useAppointments, useDeleteAppointment, useUpdateAppointment } from "@/hooks/useAppointments";
import { useNavigate } from "react-router-dom";
import { format, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

export default function Agendamentos() {
  const navigate = useNavigate();
  const today = format(new Date(), "yyyy-MM-dd");
  const [selectedDate, setSelectedDate] = useState(today);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  const { data: appointments, isLoading } = useAppointments();
  const deleteAppointment = useDeleteAppointment();
  const updateAppointment = useUpdateAppointment();

  const filteredAppointments = appointments?.filter(
    (apt) => apt.appointment_date === selectedDate
  ) || [];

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

  const handleStatusChange = async (id: string, newStatus: string) => {
    await updateAppointment.mutateAsync({ 
      id, 
      status: newStatus as "pending" | "confirmed" | "cancelled" | "completed" 
    });
  };

  const handleDelete = async () => {
    if (deleteId) {
      await deleteAppointment.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Agendamentos", active: true },
          ]}
          className="mb-8"
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Agendamentos</h1>
            <p className="text-muted-foreground">
              Gerencie todos os seus agendamentos
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)} size="lg">
            <i className="ri-add-line mr-2"></i>
            Novo Agendamento
          </Button>
        </div>

        {/* Filtros de Data */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedDate === today ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDate(today)}
              >
                Hoje
              </Button>
              <Button
                variant={selectedDate === format(addDays(new Date(), 1), "yyyy-MM-dd") ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDate(format(addDays(new Date(), 1), "yyyy-MM-dd"))}
              >
                Amanhã
              </Button>
            </div>
            <div className="flex-1 max-w-xs">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredAppointments.length} agendamento(s)
            </div>
          </div>
        </Card>

        {/* Lista de Agendamentos */}
        <div className="space-y-4">
          {isLoading ? (
            <Card className="p-12 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
              <p className="text-muted-foreground mt-4">Carregando...</p>
            </Card>
          ) : filteredAppointments.length > 0 ? (
            filteredAppointments.map((apt) => (
              <Card key={apt.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{apt.clients.name}</h3>
                      {getStatusBadge(apt.status)}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <i className="ri-scissors-line mr-2"></i>
                        {apt.services.name}
                      </div>
                      <div className="flex items-center">
                        <i className="ri-time-line mr-2"></i>
                        {apt.appointment_time} ({apt.services.duration} min)
                      </div>
                      <div className="flex items-center">
                        <i className="ri-money-dollar-circle-line mr-2"></i>
                        R$ {apt.services.price.toFixed(2)}
                      </div>
                    </div>
                    <div className="flex items-center mt-2 text-sm text-muted-foreground">
                      <i className="ri-phone-line mr-2"></i>
                      {apt.clients.phone}
                    </div>
                    {apt.notes && (
                      <div className="mt-2 p-2 bg-muted rounded text-sm">
                        <i className="ri-information-line mr-1"></i>
                        {apt.notes}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <select
                      value={apt.status}
                      onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                      className="px-3 py-2 rounded-md border bg-background text-sm"
                    >
                      <option value="pending">Pendente</option>
                      <option value="confirmed">Confirmado</option>
                      <option value="completed">Concluído</option>
                      <option value="cancelled">Cancelado</option>
                    </select>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setDeleteId(apt.id)}
                    >
                      <i className="ri-delete-bin-line mr-2"></i>
                      Excluir
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center">
              <i className="ri-calendar-line text-6xl text-muted-foreground mb-4"></i>
              <h3 className="text-xl font-semibold mb-2">Nenhum agendamento</h3>
              <p className="text-muted-foreground mb-4">
                Nenhum agendamento encontrado para {format(new Date(selectedDate), "dd/MM/yyyy", { locale: ptBR })}
              </p>
              <Button onClick={() => setModalOpen(true)}>
                <i className="ri-add-line mr-2"></i>
                Criar Agendamento
              </Button>
            </Card>
          )}
        </div>

        <AppointmentModal 
          open={modalOpen} 
          onOpenChange={setModalOpen}
          defaultDate={selectedDate}
        />

        <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
              <AlertDialogDescription>
                Tem certeza que deseja excluir este agendamento? Esta ação não pode ser desfeita.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                Excluir
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
}
