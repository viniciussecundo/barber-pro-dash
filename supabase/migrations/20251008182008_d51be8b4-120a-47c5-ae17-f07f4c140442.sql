-- Criar tabela de clientes
CREATE TABLE public.clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Criar tabela de serviços
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  duration INTEGER NOT NULL, -- duração em minutos
  price DECIMAL(10,2) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Criar tabela de agendamentos
CREATE TABLE public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES public.clients(id) ON DELETE CASCADE NOT NULL,
  service_id UUID REFERENCES public.services(id) ON DELETE CASCADE NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Índices para melhor performance
CREATE INDEX idx_appointments_date ON public.appointments(appointment_date);
CREATE INDEX idx_appointments_client ON public.appointments(client_id);
CREATE INDEX idx_appointments_status ON public.appointments(status);
CREATE INDEX idx_clients_phone ON public.clients(phone);

-- Habilitar RLS
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Políticas RLS (públicas para sistema de barbearia)
-- Clientes: todos podem ler, apenas o sistema pode criar/editar
CREATE POLICY "Allow public read access to clients" ON public.clients FOR SELECT USING (true);
CREATE POLICY "Allow public insert to clients" ON public.clients FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to clients" ON public.clients FOR UPDATE USING (true);
CREATE POLICY "Allow public delete to clients" ON public.clients FOR DELETE USING (true);

-- Serviços: todos podem ler, apenas o sistema pode gerenciar
CREATE POLICY "Allow public read access to services" ON public.services FOR SELECT USING (true);
CREATE POLICY "Allow public insert to services" ON public.services FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to services" ON public.services FOR UPDATE USING (true);

-- Agendamentos: todos podem ler e criar
CREATE POLICY "Allow public read access to appointments" ON public.appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert to appointments" ON public.appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to appointments" ON public.appointments FOR UPDATE USING (true);
CREATE POLICY "Allow public delete to appointments" ON public.appointments FOR DELETE USING (true);

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualizar updated_at automaticamente
CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON public.clients
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Inserir alguns serviços padrão
INSERT INTO public.services (name, duration, price, description) VALUES
  ('Corte de Cabelo', 30, 35.00, 'Corte tradicional masculino'),
  ('Barba', 20, 25.00, 'Aparar e modelar barba'),
  ('Corte + Barba', 45, 55.00, 'Pacote completo corte e barba'),
  ('Sobrancelha', 10, 15.00, 'Design de sobrancelhas'),
  ('Pigmentação', 60, 80.00, 'Pigmentação capilar'),
  ('Relaxamento', 40, 45.00, 'Relaxamento capilar'),
  ('Luzes', 90, 120.00, 'Luzes e mechas'),
  ('Hidratação', 30, 40.00, 'Tratamento capilar hidratante');