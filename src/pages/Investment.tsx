import { TrendingUp, Handshake, Building2, Wallet } from 'lucide-react'
import Panel from '@/components/Panel'
import StatCard from '@/components/StatCard'
import PieChart from '@/components/charts/PieChart'
import BarChart from '@/components/charts/BarChart'
import DataTable from '@/components/DataTable'
import { investmentStats, investmentSource, investmentIndustry, investmentProjects } from '@/data/mock'

export default function Investment() {
  const projectColumns = [
    { key: 'name', title: '项目名称', width: '45%' },
    { key: 'status', title: '状态', width: '20%', render: (row: typeof investmentProjects[0]) => (
      <span className={`rounded px-1.5 py-0.5 text-[10px] ${
        row.status === '落地' ? 'bg-[var(--accent-green)]/20 text-[var(--accent-green)]' :
        row.status === '签约' ? 'bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)]' :
        'bg-[var(--accent-orange)]/20 text-[var(--accent-orange)]'
      }`}>{row.status}</span>
    )},
    { key: 'amount', title: '金额(亿)', width: '35%', render: (row: typeof investmentProjects[0]) => (
      <span className="font-digits text-[var(--accent-cyan)]">{row.amount}</span>
    )},
  ]

  return (
    <div className="page-enter grid h-full grid-cols-12 gap-4 p-4 pt-0">
      <div className="col-span-12 grid grid-cols-4 gap-4">
        <StatCard label="在谈项目" value={investmentStats.talking} color="orange" icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard label="签约项目" value={investmentStats.signed} color="cyan" icon={<Handshake className="h-5 w-5" />} />
        <StatCard label="落地项目" value={investmentStats.landed} color="green" icon={<Building2 className="h-5 w-5" />} />
        <StatCard label="到位资金" value={investmentStats.capital} digits={1} unit="亿" color="blue" icon={<Wallet className="h-5 w-5" />} />
      </div>

      <div className="col-span-4 h-full">
        <Panel title="资金来源分布" className="h-full">
          <PieChart data={investmentSource} />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="产业招商占比" className="h-full">
          <PieChart data={investmentIndustry} />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="重点项目进度" className="h-full">
          <BarChart xData={investmentProjects.map((p) => p.name)} series={[{ name: '投资金额(亿元)', data: investmentProjects.map((p) => p.amount), color: '#00f2ff' }]} horizontal />
        </Panel>
      </div>

      <div className="col-span-12 h-[28%]">
        <Panel title="招商项目清单" className="h-full">
          <DataTable data={investmentProjects} columns={projectColumns} scroll={false} />
        </Panel>
      </div>
    </div>
  )
}
