import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClientModal } from "@/components/clients/ClientModal";
import { AppointmentModal } from "@/components/appointments/AppointmentModal";
import { useClients, useDeleteClient, type Client } from "@/hooks/useClients";
import { useAppointments } from "@/hooks/useAppointments";
import { useNavigate } from "react-router-dom";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

export default function Clientes() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | undefined>();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: clients, isLoading } = useClients();
  const { data: allAppointments } = useAppointments();
  const deleteClient = useDeleteClient();

  // Filtrar clientes por busca
  const filteredClients = clients?.filter((client) => {
    const search = searchTerm.toLowerCase();
    return (
      client.name.toLowerCase().includes(search) ||
      client.phone.includes(search) ||
      client.email?.toLowerCase().includes(search)
    );
  }) || [];

  // Estatísticas do cliente
  const getClientStats = (clientId: string) => {
    const appointments = allAppointments?.filter(a => a.client_id === clientId) || [];
    const lastVisit = appointments
      .filter(a => a.status === "completed")
      .sort((a, b) => new Date(b.appointment_date).getTime() - new Date(a.appointment_date).getTime())[0];
    
    const totalVisits = appointments.filter(a => a.status === "completed").length;
    
    // Serviço mais usado
    const serviceCount: Record<string, number> = {};
    appointments.forEach(apt => {
      serviceCount[apt.services.name] = (serviceCount[apt.services.name] || 0) + 1;
    });
    const favoriteService = Object.keys(serviceCount).length > 0
      ? Object.keys(serviceCount).reduce((a, b) => serviceCount[a] > serviceCount[b] ? a : b)
      : "N/A";

    return { lastVisit, totalVisits, favoriteService };
  };

  const handleEdit = (client: Client) => {
    setSelectedClient(client);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    if (deleteId) {
      await deleteClient.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedClient(undefined);
  };

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Clientes", active: true },
          ]}
          className="mb-8"
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Clientes</h1>
            <p className="text-muted-foreground">
              Gerencie sua base de clientes
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)} size="lg">
            <i className="ri-user-add-line mr-2"></i>
            Novo Cliente
          </Button>
        </div>

        {/* Busca e Estatísticas */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"></i>
                <Input
                  placeholder="Buscar por nome, telefone ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-base px-4 py-2">
                <i className="ri-user-line mr-2"></i>
                Total: {filteredClients.length}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Lista de Clientes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <Card className="p-12 text-center col-span-full">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
              <p className="text-muted-foreground mt-4">Carregando...</p>
            </Card>
          ) : filteredClients.length > 0 ? (
            filteredClients.map((client) => {
              const stats = getClientStats(client.id);
              return (
                <Card key={client.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <i className="ri-user-line text-primary text-xl"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{client.name}</h3>
                        <p className="text-sm text-muted-foreground">{client.phone}</p>
                      </div>
                    </div>
                  </div>

                  {client.email && (
                    <div className="flex items-center text-sm text-muted-foreground mb-3">
                      <i className="ri-mail-line mr-2"></i>
                      {client.email}
                    </div>
                  )}

                  <div className="space-y-2 mb-4 p-3 bg-muted/50 rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total de visitas:</span>
                      <span className="font-medium">{stats.totalVisits}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Última visita:</span>
                      <span className="font-medium">
                        {stats.lastVisit 
                          ? new Date(stats.lastVisit.appointment_date).toLocaleDateString("pt-BR")
                          : "Nunca"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Serviço favorito:</span>
                      <span className="font-medium">{stats.favoriteService}</span>
                    </div>
                  </div>

                  {client.notes && (
                    <div className="mb-4 p-2 bg-muted rounded text-sm">
                      <i className="ri-information-line mr-1"></i>
                      {client.notes}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(client)}
                      className="flex-1"
                    >
                      <i className="ri-edit-line mr-2"></i>
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setAppointmentModalOpen(true)}
                      className="flex-1"
                    >
                      <i className="ri-calendar-line mr-2"></i>
                      Agendar
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setDeleteId(client.id)}
                    >
                      <i className="ri-delete-bin-line"></i>
                    </Button>
                  </div>
                </Card>
              );
            })
          ) : (
            <Card className="p-12 text-center col-span-full">
              <i className="ri-user-line text-6xl text-muted-foreground mb-4"></i>
              <h3 className="text-xl font-semibold mb-2">Nenhum cliente encontrado</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Tente buscar com outros termos" : "Comece adicionando seu primeiro cliente"}
              </p>
              {!searchTerm && (
                <Button onClick={() => setModalOpen(true)}>
                  <i className="ri-user-add-line mr-2"></i>
                  Adicionar Cliente
                </Button>
              )}
            </Card>
          )}
        </div>

        <ClientModal 
          open={modalOpen} 
          onOpenChange={handleCloseModal}
          client={selectedClient}
        />

        <AppointmentModal 
          open={appointmentModalOpen} 
          onOpenChange={setAppointmentModalOpen}
        />

        <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
              <AlertDialogDescription>
                Tem certeza que deseja excluir este cliente? Todos os agendamentos relacionados também serão excluídos. Esta ação não pode ser desfeita.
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
