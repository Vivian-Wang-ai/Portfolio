import { Building2, Award, FlaskConical, Users } from 'lucide-react'
import Panel from '@/components/Panel'
import StatCard from '@/components/StatCard'
import PieChart from '@/components/charts/PieChart'
import BarChart from '@/components/charts/BarChart'
import LineChart from '@/components/charts/LineChart'
import { enterpriseStats, enterpriseIndustry, enterpriseOutput, enterpriseTrend } from '@/data/mock'

export default function Enterprise() {
  return (
    <div className="page-enter grid h-full grid-cols-12 gap-4 p-4 pt-0">
      <div className="col-span-12 grid grid-cols-4 gap-4">
        <StatCard label="入驻企业" value={enterpriseStats.total} color="cyan" icon={<Building2 className="h-5 w-5" />} />
        <StatCard label="规上企业" value={enterpriseStats.aboveScale} color="blue" icon={<Award className="h-5 w-5" />} />
        <StatCard label="高新技术企业" value={enterpriseStats.highTech} color="green" icon={<FlaskConical className="h-5 w-5" />} />
        <StatCard label="在研管线" value={enterpriseStats.pipelines} color="orange" icon={<Users className="h-5 w-5" />} />
      </div>

      <div className="col-span-4 h-full">
        <Panel title="行业分布" className="h-full">
          <PieChart data={enterpriseIndustry} roseType="radius" />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="企业产值 TOP5" className="h-full">
          <BarChart xData={enterpriseOutput.map((e) => e.name)} series={[{ name: '产值(亿元)', data: enterpriseOutput.map((e) => e.value), color: '#ff9f2e' }]} horizontal />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="入驻与迁出趋势" className="h-full">
          <LineChart
            xData={enterpriseTrend.months}
            series={[
              { name: '新入驻', data: enterpriseTrend.new, color: '#00e396' },
              { name: '迁出', data: enterpriseTrend.leave, color: '#ff4560' },
            ]}
          />
        </Panel>
      </div>

      <div className="col-span-12 grid grid-cols-5 gap-4">
        {enterpriseOutput.map((item, idx) => (
          <div key={idx} className="glass-panel flex items-center justify-between rounded-lg p-3">
            <div>
              <div className="text-xs text-[var(--text-secondary)]">{item.name}</div>
              <div className="font-digits text-xl font-bold text-[var(--accent-cyan)]">{item.value}<span className="ml-1 text-xs text-[var(--text-secondary)]">亿</span></div>
            </div>
            <div className="font-digits text-2xl font-bold text-white/10">{idx + 1}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
