import { MetricCard } from "./components/MetricCard";
import { FunnelChartComponent } from "./components/FunnelChart";
import { TrendChartComponent } from "./components/TrendChart";
import { IndustryPieChartComponent } from "./components/IndustryPieChart";
import { ProjectListComponent } from "./components/ProjectList";
import { keyMetrics, metricChanges } from "./data/mockData";
import { Activity, Calendar, RefreshCw, Download } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center animate-pulse-glow">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">生物医药园区招商分析</h1>
                <p className="text-xs text-gray-500">Biopharma Park Investment Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>2024年6月</span>
              </div>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm text-gray-700">
                <RefreshCw className="w-4 h-4" />
                <span>刷新</span>
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 text-sm font-medium">
                <Download className="w-4 h-4" />
                <span>导出报告</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-8">
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-2xl -ml-24 -mb-24"></div>
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">招商战报</h2>
                  <p className="text-emerald-100">2024年上半年招商成果汇总</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-emerald-100">累计落地项目</p>
                  <p className="text-4xl font-bold">{keyMetrics.totalProjects}</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="text-sm text-emerald-100 mb-1">总投资额</p>
                  <p className="text-xl font-semibold">{keyMetrics.totalInvestment}亿</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="text-sm text-emerald-100 mb-1">平均投资额</p>
                  <p className="text-xl font-semibold">{keyMetrics.avgInvestment}万</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="text-sm text-emerald-100 mb-1">入驻率</p>
                  <p className="text-xl font-semibold">{keyMetrics.occupancyRate}%</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <p className="text-sm text-emerald-100 mb-1">成功率</p>
                  <p className="text-xl font-semibold">{keyMetrics.successfulRate}%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">核心指标</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <MetricCard
              title="落地项目数"
              value={keyMetrics.totalProjects}
              suffix="个"
              change={metricChanges.totalProjects}
              icon="building"
            />
            <MetricCard
              title="总投资额"
              value={keyMetrics.totalInvestment}
              suffix="亿"
              change={metricChanges.totalInvestment}
              icon="dollar"
            />
            <MetricCard
              title="本月新增"
              value={keyMetrics.newProjects}
              suffix="个"
              change={metricChanges.newProjects}
              icon="users"
            />
            <MetricCard
              title="平均投资额"
              value={keyMetrics.avgInvestment}
              suffix="万"
              change={metricChanges.avgInvestment}
              icon="target"
            />
            <MetricCard
              title="入驻率"
              value={keyMetrics.occupancyRate}
              suffix="%"
              change={metricChanges.occupancyRate}
              icon="percent"
            />
            <MetricCard
              title="转化成功率"
              value={keyMetrics.successfulRate}
              suffix="%"
              change={metricChanges.successfulRate}
              icon="trending"
            />
          </div>
        </section>

        <section className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FunnelChartComponent />
            <div className="space-y-6">
              <TrendChartComponent />
              <IndustryPieChartComponent />
            </div>
          </div>
        </section>

        <section>
          <ProjectListComponent />
        </section>
      </main>

      <footer className="mt-12 py-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          <p>生物医药园区招商分析系统 © 2024</p>
        </div>
      </footer>
    </div>
  );
}

export default App;