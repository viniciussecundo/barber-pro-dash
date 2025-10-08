import { AppLayout } from "@/components/layout/AppLayout";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";
import { AlertCard } from "@/components/ui/alert-card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { Loader2, Mail, Lock, Search, Plus } from "lucide-react";

export default function UIKit() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="p-8">
        <BreadcrumbNav
          items={[
            { label: "Dashboard", onClick: () => navigate("/") },
            { label: "Componentes" },
            { label: "UI Kit", active: true },
          ]}
          className="mb-8"
        />

        <h1 className="text-3xl font-bold text-foreground mb-2">UI Kit</h1>
        <p className="text-muted-foreground mb-8">
          Biblioteca completa de componentes de interface
        </p>

        {/* Alerts */}
        <div className="space-y-4 mb-8">
          <AlertCard variant="success" title="Sucesso!">
            Operação realizada com sucesso!
          </AlertCard>

          <AlertCard variant="error" title="Erro">
            Ocorreu um erro ao processar a solicitação.
          </AlertCard>

          <AlertCard variant="warning" title="Atenção">
            Esta ação não pode ser desfeita.
          </AlertCard>

          <AlertCard variant="info">
            Informação importante para o usuário.
          </AlertCard>
        </div>

        {/* Buttons */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Botões</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button>Primário</Button>
              <Button variant="secondary">Secundário</Button>
              <Button variant="outline">Contorno</Button>
              <Button variant="ghost">Fantasma</Button>
              <Button disabled>Desabilitado</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">Pequeno</Button>
              <Button size="default">Médio</Button>
              <Button size="lg">Grande</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Carregando
              </Button>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Com Ícone
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Avatares e Carregamento */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Avatares e Carregamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-3">Avatares</h3>
              <div className="flex items-center space-x-4">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-xs">XS</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-sm">SM</AvatarFallback>
                </Avatar>
                <Avatar className="h-10 w-10">
                  <AvatarFallback>MD</AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="text-lg">LG</AvatarFallback>
                </Avatar>
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-xl">XL</AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12">
                  <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
                  <AvatarFallback>BB</AvatarFallback>
                </Avatar>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-3">Indicadores de Carregamento</h3>
              <div className="flex items-center space-x-8">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <div className="flex flex-col items-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  <p className="mt-2 text-sm text-muted-foreground">Carregando dados...</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Modal */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Modal</CardTitle>
          </CardHeader>
          <CardContent>
            <Dialog>
              <DialogTrigger asChild>
                <Button>Abrir Modal</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Exemplo de Modal</DialogTitle>
                  <DialogDescription>
                    Este é um exemplo de modal usando o componente Dialog do shadcn/ui.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground">
                    Aqui você pode adicionar qualquer conteúdo que desejar dentro do modal.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Componentes Interativos */}
        <Card>
          <CardHeader>
            <CardTitle>Componentes Interativos</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="forms" className="w-full">
              <TabsList>
                <TabsTrigger value="forms">Formulários</TabsTrigger>
                <TabsTrigger value="controls">Controles</TabsTrigger>
                <TabsTrigger value="data">Dados</TabsTrigger>
              </TabsList>
              <TabsContent value="forms" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Nome completo</Label>
                    <Input id="name" placeholder="Digite seu nome" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="email" type="email" placeholder="seu@email.com" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="password">Senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="search">Buscar</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="search" placeholder="Pesquisar..." className="pl-10" />
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea id="description" placeholder="Digite uma descrição..." rows={4} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Selecione uma opção</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma opção" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Opção 1</SelectItem>
                        <SelectItem value="2">Opção 2</SelectItem>
                        <SelectItem value="3">Opção 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Múltipla escolha</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione opções" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="a">Opção A</SelectItem>
                        <SelectItem value="b">Opção B</SelectItem>
                        <SelectItem value="c">Opção C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="controls">
                <p className="text-muted-foreground">Componentes de controle serão exibidos aqui.</p>
              </TabsContent>
              <TabsContent value="data">
                <p className="text-muted-foreground">Componentes de dados serão exibidos aqui.</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
