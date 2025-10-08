import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AppointmentModal } from "@/components/appointments/AppointmentModal";
import { useAppointments } from "@/hooks/useAppointments";
import { useNavigate } from "react-router-dom";
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths,
  startOfWeek,
  endOfWeek,
  addDays
} from "date-fns";
import { ptBR } from "date-fns/locale";

type ViewMode = "day" | "month";

export default function Agenda() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  const { data: allAppointments } = useAppointments();

  // Horários disponíveis (9h às 18h)
  const businessHours = Array.from({ length: 10 }, (_, i) => `${String(9 + i).padStart(2, "0")}:00`);

  // Função para pegar agendamentos de um dia
  const getAppointmentsForDate = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return allAppointments?.filter(apt => apt.appointment_date === dateStr) || [];
  };

  // Função para pegar agendamentos de um horário específico
  const getAppointmentsByTime = (date: Date, time: string) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return allAppointments?.filter(apt => 
      apt.appointment_date === dateStr && apt.appointment_time.startsWith(time.slice(0, 2))
    ) || [];
  };

  // Navegação de meses
  const goToPreviousMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const goToToday = () => setCurrentDate(new Date());

  // Dias do calendário
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { locale: ptBR });
  const calendarEnd = endOfWeek(monthEnd, { locale: ptBR });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Estatísticas do dia
  const todayAppointments = getAppointmentsForDate(currentDate);
  const confirmed = todayAppointments.filter(a => a.status === "confirmed").length;
  const pending = todayAppointments.filter(a => a.status === "pending").length;
  const available = businessHours.length - todayAppointments.length;

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      confirmed: "bg-primary",
      pending: "bg-secondary",
      cancelled: "bg-destructive",
      completed: "bg-muted",
    };
    return colors[status] || "bg-muted";
  };

  const handleDayClick = (date: Date) => {
    setCurrentDate(date);
    setViewMode("day");
  };

  const handleTimeSlotClick = (time: string) => {
    setSelectedDate(format(currentDate, "yyyy-MM-dd"));
    setModalOpen(true);
  };

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Agenda", active: true },
          ]}
          className="mb-8"
        />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Agenda</h1>
            <p className="text-muted-foreground">
              Visualize e organize sua agenda
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "day" ? "default" : "outline"}
              onClick={() => setViewMode("day")}
            >
              <i className="ri-calendar-check-line mr-2"></i>
              Dia
            </Button>
            <Button
              variant={viewMode === "month" ? "default" : "outline"}
              onClick={() => setViewMode("month")}
            >
              <i className="ri-calendar-line mr-2"></i>
              Mês
            </Button>
          </div>
        </div>

        {/* Navegação */}
        <Card className="p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={goToPreviousMonth}>
                <i className="ri-arrow-left-line"></i>
              </Button>
              <Button variant="outline" size="sm" onClick={goToNextMonth}>
                <i className="ri-arrow-right-line"></i>
              </Button>
              <Button variant="outline" size="sm" onClick={goToToday}>
                Hoje
              </Button>
            </div>
            <h2 className="text-xl font-semibold">
              {format(currentDate, "MMMM 'de' yyyy", { locale: ptBR })}
            </h2>
            <div className="flex gap-2">
              <Badge variant="outline">Total: {todayAppointments.length}</Badge>
              <Badge>Confirmados: {confirmed}</Badge>
              <Badge variant="secondary">Pendentes: {pending}</Badge>
            </div>
          </div>
        </Card>

        {/* Visualização Mensal */}
        {viewMode === "month" && (
          <Card className="p-6">
            <div className="grid grid-cols-7 gap-2">
              {/* Cabeçalho dos dias da semana */}
              {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                <div key={day} className="text-center font-semibold text-sm text-muted-foreground p-2">
                  {day}
                </div>
              ))}

              {/* Dias do calendário */}
              {calendarDays.map((day, idx) => {
                const dayAppointments = getAppointmentsForDate(day);
                const isCurrentMonth = isSameMonth(day, currentDate);
                const isToday = isSameDay(day, new Date());

                return (
                  <button
                    key={idx}
                    onClick={() => handleDayClick(day)}
                    className={`
                      min-h-24 p-2 rounded-lg border transition-all hover:shadow-md
                      ${isCurrentMonth ? "bg-card" : "bg-muted/30"}
                      ${isToday ? "border-primary border-2" : "border-border"}
                    `}
                  >
                    <div className="text-right mb-2">
                      <span className={`text-sm font-medium ${isToday ? "text-primary" : "text-foreground"}`}>
                        {format(day, "d")}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {dayAppointments.slice(0, 3).map((apt) => (
                        <div
                          key={apt.id}
                          className={`text-xs p-1 rounded truncate ${getStatusColor(apt.status)} text-white`}
                        >
                          {apt.appointment_time.slice(0, 5)} - {apt.clients.name.split(" ")[0]}
                        </div>
                      ))}
                      {dayAppointments.length > 3 && (
                        <div className="text-xs text-muted-foreground">
                          +{dayAppointments.length - 3} mais
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        {/* Visualização Diária */}
        {viewMode === "day" && (
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold">
                {format(currentDate, "EEEE, dd 'de' MMMM", { locale: ptBR })}
              </h3>
              <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                <span>Disponíveis: {available}</span>
                <span>Confirmados: {confirmed}</span>
                <span>Pendentes: {pending}</span>
              </div>
            </div>

            <div className="space-y-2">
              {businessHours.map((time) => {
                const appointments = getAppointmentsByTime(currentDate, time);
                const isAvailable = appointments.length === 0;

                return (
                  <div
                    key={time}
                    className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-20 font-semibold text-sm">{time}</div>
                    <div className="flex-1">
                      {isAvailable ? (
                        <button
                          onClick={() => handleTimeSlotClick(time)}
                          className="w-full text-left p-3 rounded border-2 border-dashed border-muted-foreground/30 hover:border-primary hover:bg-primary/5 transition-colors"
                        >
                          <span className="text-muted-foreground">
                            <i className="ri-add-line mr-2"></i>
                            Disponível - Clique para agendar
                          </span>
                        </button>
                      ) : (
                        <div className="space-y-2">
                          {appointments.map((apt) => (
                            <div
                              key={apt.id}
                              className={`p-3 rounded ${getStatusColor(apt.status)} bg-opacity-10 border`}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">{apt.clients.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {apt.services.name} • {apt.services.duration}min • R$ {apt.services.price}
                                  </p>
                                </div>
                                <Badge>{apt.status === "confirmed" ? "Confirmado" : "Pendente"}</Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        <AppointmentModal 
          open={modalOpen} 
          onOpenChange={setModalOpen}
          defaultDate={selectedDate}
        />
      </div>
    </AppLayout>
  );
}
