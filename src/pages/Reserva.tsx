import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useServices } from "@/hooks/useServices";
import { useAppointments, useCreateAppointment } from "@/hooks/useAppointments";
import { useCreateClient } from "@/hooks/useClients";
import { format, addDays, parse, isBefore } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";

type Step = "personal" | "service" | "date" | "time" | "confirm";

export default function Reserva() {
  const [step, setStep] = useState<Step>("personal");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceId: "",
    date: "",
    time: "",
  });

  const { data: services } = useServices();
  const { data: appointments } = useAppointments();
  const createClient = useCreateClient();
  const createAppointment = useCreateAppointment();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Horários disponíveis (9h às 18h)
  const businessHours = Array.from({ length: 10 }, (_, i) => `${String(9 + i).padStart(2, "0")}:00`);

  // Obter horário atual no Distrito Federal Brasil
  const TIMEZONE = "America/Sao_Paulo";
  const now = toZonedTime(new Date(), TIMEZONE);

  // Datas disponíveis (incluindo hoje até 30 dias)
  const availableDates = Array.from({ length: 30 }, (_, i) => {
    const date = addDays(now, i);
    return format(date, "yyyy-MM-dd");
  });

  // Verificar horários ocupados e filtrar horários passados
  const getAvailableTimes = (date: string) => {
    const dayAppointments = appointments?.filter(apt => apt.appointment_date === date) || [];
    const occupiedTimes = dayAppointments.map(apt => apt.appointment_time.slice(0, 5));
    
    let availableHours = businessHours.filter(time => !occupiedTimes.includes(time));
    
    // Se for hoje, filtrar horários que já passaram
    const today = format(now, "yyyy-MM-dd");
    if (date === today) {
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      availableHours = availableHours.filter(time => {
        const [hour] = time.split(":").map(Number);
        // Permitir apenas horários futuros (com pelo menos 1 hora de antecedência)
        return hour > currentHour || (hour === currentHour && currentMinute < 30);
      });
    }
    
    return availableHours;
  };

  const selectedService = services?.find(s => s.id === formData.serviceId);
  const availableTimes = formData.date ? getAvailableTimes(formData.date) : [];

  const canProceed = () => {
    switch (step) {
      case "personal":
        return formData.name && formData.phone;
      case "service":
        return formData.serviceId;
      case "date":
        return formData.date;
      case "time":
        return formData.time;
      default:
        return false;
    }
  };

  const handleNext = () => {
    const steps: Step[] = ["personal", "service", "date", "time", "confirm"];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const steps: Step[] = ["personal", "service", "date", "time", "confirm"];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      // Criar cliente
      const clientData = await createClient.mutateAsync({
        name: formData.name,
        phone: formData.phone,
        email: formData.email || null,
        notes: null,
      });

      // Criar agendamento
      await createAppointment.mutateAsync({
        client_id: clientData.id,
        service_id: formData.serviceId,
        appointment_date: formData.date,
        appointment_time: formData.time,
        status: "pending",
      });

      setSuccess(true);
      toast.success("Agendamento realizado com sucesso!");
    } catch (error) {
      toast.error("Erro ao realizar agendamento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-check-line text-primary text-4xl"></i>
          </div>
          <h2 className="text-2xl font-bold mb-4">Agendamento Confirmado!</h2>
          <div className="space-y-2 text-left bg-muted p-4 rounded-lg mb-6">
            <p><strong>Nome:</strong> {formData.name}</p>
            <p><strong>Serviço:</strong> {selectedService?.name}</p>
            <p><strong>Data:</strong> {format(new Date(formData.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</p>
            <p><strong>Horário:</strong> {formData.time}</p>
            <p><strong>Valor:</strong> R$ {selectedService?.price.toFixed(2)}</p>
          </div>
          <p className="text-muted-foreground mb-4">
            Você receberá uma confirmação no WhatsApp: {formData.phone}
          </p>
          <Button onClick={() => {
            setSuccess(false);
            setStep("personal");
            setFormData({ name: "", phone: "", email: "", serviceId: "", date: "", time: "" });
          }} className="w-full">
            Fazer Outro Agendamento
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-pacifico text-primary mb-2">BarberPro</h1>
          <p className="text-muted-foreground">Reserve seu horário online</p>
        </div>

        {/* Progress */}
        <div className="flex justify-between mb-8">
          {[
            { key: "personal", icon: "ri-user-line", label: "Dados" },
            { key: "service", icon: "ri-scissors-line", label: "Serviço" },
            { key: "date", icon: "ri-calendar-line", label: "Data" },
            { key: "time", icon: "ri-time-line", label: "Horário" },
            { key: "confirm", icon: "ri-check-line", label: "Confirmar" },
          ].map((s, idx) => {
            const steps: Step[] = ["personal", "service", "date", "time", "confirm"];
            const currentIdx = steps.indexOf(step);
            const isActive = steps.indexOf(s.key as Step) <= currentIdx;
            
            return (
              <div key={s.key} className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <i className={s.icon}></i>
                </div>
                <span className="text-xs text-muted-foreground hidden md:block">{s.label}</span>
              </div>
            );
          })}
        </div>

        {/* Step Personal */}
        {step === "personal" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Seus Dados</h2>
            <div>
              <Label>Nome Completo *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Digite seu nome"
                required
              />
            </div>
            <div>
              <Label>Telefone (WhatsApp) *</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="(00) 00000-0000"
                required
              />
            </div>
            <div>
              <Label>Email (opcional)</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
              />
            </div>
          </div>
        )}

        {/* Step Service */}
        {step === "service" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Escolha o Serviço</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services?.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setFormData({ ...formData, serviceId: service.id })}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    formData.serviceId === service.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-1">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{service.duration} minutos</span>
                    <span className="text-lg font-bold text-primary">R$ {service.price.toFixed(2)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step Date */}
        {step === "date" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Escolha a Data</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-h-96 overflow-y-auto">
              {availableDates.map((date) => (
                <button
                  key={date}
                  onClick={() => setFormData({ ...formData, date, time: "" })}
                  className={`p-4 rounded-lg border-2 text-center transition-all ${
                    formData.date === date
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-lg font-bold">
                    {format(new Date(date), "dd")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {format(new Date(date), "MMM", { locale: ptBR })}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {format(new Date(date), "EEE", { locale: ptBR })}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step Time */}
        {step === "time" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Escolha o Horário</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Data: {format(new Date(formData.date), "dd 'de' MMMM", { locale: ptBR })}
            </p>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {availableTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => setFormData({ ...formData, time })}
                  className={`p-4 rounded-lg border-2 text-center transition-all ${
                    formData.time === time
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="font-semibold">{time}</div>
                </button>
              ))}
            </div>
            {availableTimes.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                Nenhum horário disponível para esta data. Escolha outra data.
              </p>
            )}
          </div>
        )}

        {/* Step Confirm */}
        {step === "confirm" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Confirme seus Dados</h2>
            <div className="space-y-3 bg-muted p-4 rounded-lg">
              <div>
                <span className="text-sm text-muted-foreground">Nome:</span>
                <p className="font-medium">{formData.name}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Telefone:</span>
                <p className="font-medium">{formData.phone}</p>
              </div>
              {formData.email && (
                <div>
                  <span className="text-sm text-muted-foreground">Email:</span>
                  <p className="font-medium">{formData.email}</p>
                </div>
              )}
              <div>
                <span className="text-sm text-muted-foreground">Serviço:</span>
                <p className="font-medium">{selectedService?.name}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Data:</span>
                <p className="font-medium">
                  {format(new Date(formData.date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Horário:</span>
                <p className="font-medium">{formData.time}</p>
              </div>
              <div className="pt-3 border-t border-border">
                <span className="text-sm text-muted-foreground">Valor Total:</span>
                <p className="text-2xl font-bold text-primary">R$ {selectedService?.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-4 mt-8">
          {step !== "personal" && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              Voltar
            </Button>
          )}
          {step !== "confirm" ? (
            <Button 
              onClick={handleNext} 
              disabled={!canProceed()}
              className="flex-1"
            >
              Próximo
            </Button>
          ) : (
            <Button 
              onClick={handleConfirm} 
              disabled={loading}
              className="flex-1"
            >
              {loading ? "Confirmando..." : "Confirmar Agendamento"}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
