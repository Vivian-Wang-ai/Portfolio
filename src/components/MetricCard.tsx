import { TrendingUp, Building2, DollarSign, Users, Target, Percent } from "lucide-react";
import { cn } from "../lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  suffix?: string;
  change: number;
  icon: "building" | "dollar" | "users" | "target" | "percent" | "trending";
}

const iconMap = {
  building: Building2,
  dollar: DollarSign,
  users: Users,
  target: Target,
  percent: Percent,
  trending: TrendingUp,
};

const colorMap = {
  building: "bg-emerald-500",
  dollar: "bg-blue-500",
  users: "bg-purple-500",
  target: "bg-amber-500",
  percent: "bg-cyan-500",
  trending: "bg-rose-500",
};

export function MetricCard({ title, value, suffix, change, icon }: MetricCardProps) {
  const Icon = iconMap[icon];
  const bgColor = colorMap[icon];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-gray-900">{value}</span>
            {suffix && <span className="text-lg text-gray-600">{suffix}</span>}
          </div>
          <div className="mt-2 flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium text-emerald-600">+{change}%</span>
            <span className="text-xs text-gray-400">较上月</span>
          </div>
        </div>
        <div className={cn("p-3 rounded-xl", bgColor, "group-hover:scale-110 transition-transform duration-300")}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}