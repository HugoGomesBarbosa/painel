import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ApiResponse, Training } from "@/types/training";
import { Timeline } from "@/components/Timeline";
import { StatsCard } from "@/components/StatsCard";
import { 
  Users, 
  CheckCircle, 
  Calendar, 
  TrendingUp,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const API_URL = "https://script.google.com/macros/s/AKfycbyZQ7N41fRSHs3P0rWjD-v570o3uI0zvaHrE__H-iHAGX4sQTBKCG63UVpOs8OL-3w9Cg/exec";

const Index = () => {
  const [selectedPartner, setSelectedPartner] = useState<string>("all");

  const { data, isLoading, error } = useQuery<ApiResponse>({
    queryKey: ["trainings"],
    queryFn: async () => {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Erro ao buscar dados");
      return response.json();
    },
  });

  useEffect(() => {
    if (error) {
      toast.error("Erro ao carregar treinamentos");
    }
  }, [error]);

  const trainings = data?.dados || [];
  
  const filteredTrainings = selectedPartner === "all" 
    ? trainings 
    : trainings.filter(t => t.PARCEIRA === selectedPartner);

  const partners = [...new Set(trainings.map(t => t.PARCEIRA))];
  
  const totalTrainings = filteredTrainings.length;
  const completedWeb = filteredTrainings.filter(t => t["TREINADO VIA WEB"] === "SIM").length;
  const completedMobile = filteredTrainings.filter(t => t["TREINADO VIA MOBILE"] === "SIM").length;
  const completionRate = totalTrainings > 0 
    ? Math.round(((completedWeb + completedMobile) / (totalTrainings * 2)) * 100)
    : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Carregando treinamentos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-primary">
                Painel de Treinamentos
              </h1>
              <p className="text-muted-foreground mt-1">
                Acompanhamento em tempo real das capacitações
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <Select value={selectedPartner} onValueChange={setSelectedPartner}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filtrar parceira" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Parceiras</SelectItem>
                  {partners.map((partner) => (
                    <SelectItem key={partner} value={partner}>
                      {partner}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="Total de Treinamentos"
            value={totalTrainings}
            icon={Calendar}
            variant="primary"
          />
          <StatsCard
            title="Treinados (Web)"
            value={completedWeb}
            icon={CheckCircle}
          />
          <StatsCard
            title="Treinados (Mobile)"
            value={completedMobile}
            icon={Users}
          />
          <StatsCard
            title="Taxa de Conclusão"
            value={`${completionRate}%`}
            icon={TrendingUp}
          />
        </div>

        {/* Timeline Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-0.5 flex-1 bg-gradient-primary" />
            <h2 className="text-2xl font-bold text-primary">Timeline de Treinamentos</h2>
            <div className="h-0.5 flex-1 bg-gradient-primary" />
          </div>

          {filteredTrainings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                Nenhum treinamento encontrado para os filtros selecionados.
              </p>
            </div>
          ) : (
            <Timeline trainings={filteredTrainings} />
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
