import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  variant?: "default" | "primary";
}

export const StatsCard = ({ title, value, icon: Icon, variant = "default" }: StatsCardProps) => {
  return (
    <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">{title}</p>
            <p className="text-4xl font-bold mt-2 text-foreground">
              {value}
            </p>
          </div>
          <div className={`p-4 rounded-xl ${variant === "primary" ? "bg-primary" : "bg-primary/10"}`}>
            <Icon className={`h-7 w-7 ${variant === "primary" ? "text-white" : "text-primary"}`} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </Card>
  );
};
