import { ReactNode } from "react";

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: { value: number; positive: boolean };
  variant?: "default" | "primary" | "accent" | "warning";
}

const variantStyles = {
  default: "bg-card stat-shadow",
  primary: "gradient-primary text-primary-foreground",
  accent: "gradient-accent text-accent-foreground",
  warning: "bg-warning text-warning-foreground",
};

export default function StatsCard({ title, value, subtitle, icon, trend, variant = "default" }: Props) {
  const isPrimary = variant !== "default";

  return (
    <div className={`rounded-xl p-5 ${variantStyles[variant]} animate-fade-in`}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-xs font-medium uppercase tracking-wider ${isPrimary ? "opacity-80" : "text-muted-foreground"}`}>
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
          {subtitle && (
            <p className={`mt-1 text-sm ${isPrimary ? "opacity-80" : "text-muted-foreground"}`}>{subtitle}</p>
          )}
          {trend && (
            <p className={`mt-1 text-sm font-medium ${trend.positive ? "text-success" : "text-destructive"}`}>
              {trend.positive ? "↑" : "↓"} {Math.abs(trend.value)}% from last week
            </p>
          )}
        </div>
        <div className={`rounded-lg p-2.5 ${isPrimary ? "bg-primary-foreground/20" : "bg-muted"}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
