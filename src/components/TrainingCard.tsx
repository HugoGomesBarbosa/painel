import { Training } from "@/types/training";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { User, CheckCircle2, XCircle, Clock } from "lucide-react";

interface TrainingCardProps {
  training: Training;
  status: "past" | "current" | "future";
  isPending?: boolean;
  isFirst?: boolean;
}

export const TrainingCard = ({ training, status, isPending = false, isFirst = false }: TrainingCardProps) => {
  const isPast = status === "past";
  const isCurrent = status === "current";
  const webTrained = training["TREINADO VIA WEB"] === "SIM";
  const mobileTrained = training["TREINADO VIA MOBILE"] === "SIM";
  
  const cardClasses = `
    transition-all duration-300 hover:shadow-lg border-l-4
    ${isCurrent && !isPending ? "border-l-primary bg-primary/5" : ""}
    ${isPending ? "border-l-warning bg-warning/5" : "border-l-transparent"}
    ${isPast ? "opacity-70" : ""}
    ${isFirst ? "" : "mt-3"}
  `;

  return (
    <Card className={cardClasses}>
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              <h4 className="font-semibold text-foreground">{training.ENCARREGADO}</h4>
              {isPending && (
                <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">
                  <Clock className="h-3 w-3 mr-1" />
                  Aguardando
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-1 ml-6">
              Instrutor: {training.INSTRUTOR}
            </p>
          </div>
          
          {/* Training Status */}
          {!isPending && (
            <div className="flex gap-2">
              <Badge variant={webTrained ? "default" : "destructive"} className="flex items-center gap-1">
                {webTrained ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                Web
              </Badge>
              <Badge variant={mobileTrained ? "default" : "destructive"} className="flex items-center gap-1">
                {mobileTrained ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                Mobile
              </Badge>
            </div>
          )}
        </div>

        {/* Motivo */}
        {training["MOTIVO DO NÃO TREINAMENTO"] && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg ml-6">
            <p className="font-medium">Motivo:</p>
            <p>{training["MOTIVO DO NÃO TREINAMENTO"]}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

