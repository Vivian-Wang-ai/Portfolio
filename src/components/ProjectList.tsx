import { Building2, Clock, DollarSign, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { recentProjects } from "../data/mockData";
import { cn } from "../lib/utils";

export function ProjectListComponent() {
  const statusMap = {
    success: { label: "正式落地", color: "bg-emerald-100 text-emerald-700", icon: CheckCircle2 },
    warning: { label: "意向签约", color: "bg-amber-100 text-amber-700", icon: AlertCircle },
    info: { label: "洽谈中", color: "bg-blue-100 text-blue-700", icon: Info },
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">近期重点项目</h3>
      <div className="space-y-3">
        {recentProjects.map((project) => {
          const status = statusMap[project.status as keyof typeof statusMap];
          const StatusIcon = status.icon;
          return (
            <div
              key={project.id}
              className="p-4 rounded-xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-900">{project.name}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{project.company}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{project.stage}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <DollarSign className="w-4 h-4" />
                      <span>{project.investment}</span>
                    </div>
                  </div>
                </div>
                <div className={cn("px-3 py-1.5 rounded-full flex items-center gap-1.5", status.color)}>
                  <StatusIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">{project.stage}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}