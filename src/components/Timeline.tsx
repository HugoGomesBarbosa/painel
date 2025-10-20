import { Training } from "@/types/training";
import { TrainingCard } from "./TrainingCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2 } from "lucide-react";

interface TimelineProps {
  trainings: Training[];
}

interface GroupedTraining {
  date: Date;
  parceira: string;
  trainings: Training[];
  status: "past" | "current" | "future";
  isPending: boolean;
}

export const Timeline = ({ trainings }: TimelineProps) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Função para verificar se é pendente (sem data real de treinamento)
  const isPendingTraining = (training: Training) => {
    return !training["DATA REAL DO TREINAMENTO"] || training["DATA REAL DO TREINAMENTO"] === "";
  };

  // Agrupar por data e parceira
  const grouped = trainings.reduce((acc, training) => {
    // Usa data prevista se não houver data real
    const dateStr = training["DATA REAL DO TREINAMENTO"] || training["DATA PREVISTA DE TREINAMENTO"];
    const date = new Date(dateStr);
    date.setHours(0, 0, 0, 0);
    const dateKey = date.toISOString();
    const parceira = training.PARCEIRA;
    const key = `${dateKey}-${parceira}`;

    if (!acc[key]) {
      const isPending = isPendingTraining(training);
      acc[key] = {
        date,
        parceira,
        trainings: [],
        status: date.getTime() === today.getTime() ? "current" : 
                date < today ? "past" : "future",
        isPending
      };
    }
    acc[key].trainings.push(training);
    return acc;
  }, {} as Record<string, GroupedTraining>);

  // Ordenar por data
  const sortedGroups = Object.values(grouped).sort((a, b) => 
    a.date.getTime() - b.date.getTime()
  );

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-timeline" />

      {/* Grouped Training Items */}
      <div className="space-y-6">
        {sortedGroups.map((group, groupIndex) => {
          const isCurrent = group.status === "current";
          const isPending = group.isPending;
          
          return (
            <div 
              key={`${group.date.toISOString()}-${group.parceira}`} 
              className="relative pl-16 animate-fade-in"
              style={{ animationDelay: `${groupIndex * 0.1}s` }}
            >
              {/* Timeline Dot */}
              <div
                className={`
                  absolute left-4 top-6 w-5 h-5 rounded-full border-4 border-background z-10
                  ${isCurrent && !isPending ? "bg-primary shadow-lg shadow-primary/50 ring-4 ring-primary/20" : ""}
                  ${isPending ? "bg-warning shadow-lg shadow-warning/50 ring-4 ring-warning/20" : ""}
                  ${group.status === "past" ? "bg-muted" : ""}
                  ${group.status === "future" && !isPending ? "bg-secondary" : ""}
                `}
              />

              {/* Group Card */}
              <Card className={`overflow-hidden ${isCurrent && !isPending ? "ring-2 ring-primary" : ""} ${isPending ? "ring-2 ring-warning" : ""}`}>
                {/* Group Header */}
                <div className={`p-4 border-b flex items-center justify-between ${isCurrent && !isPending ? "bg-primary/5" : ""} ${isPending ? "bg-warning/5" : "bg-muted/30"}`}>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className={`h-5 w-5 ${isPending ? "text-warning" : "text-primary"}`} />
                      <span className="font-semibold text-lg">
                        {group.date.toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric"
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="secondary" className="font-semibold">
                        {group.parceira}
                      </Badge>
                    </div>
                  </div>
                  <Badge variant={isPending ? "outline" : isCurrent ? "default" : "outline"} className={isPending ? "bg-warning/10 text-warning border-warning/30" : ""}>
                    {group.trainings.length} {group.trainings.length === 1 ? "treinamento" : "treinamentos"}
                  </Badge>
                </div>

                {/* Training Cards */}
                <div className="p-4 space-y-0">
                  {group.trainings.map((training, index) => (
                    <TrainingCard
                      key={index}
                      training={training}
                      status={group.status}
                      isPending={isPendingTraining(training)}
                      isFirst={index === 0}
                    />
                  ))}
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
};
