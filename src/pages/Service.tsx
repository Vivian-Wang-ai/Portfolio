import { ClipboardCheck, Clock, Smile, AlertCircle } from 'lucide-react'
import Panel from '@/components/Panel'
import StatCard from '@/components/StatCard'
import PieChart from '@/components/charts/PieChart'
import BarChart from '@/components/charts/BarChart'
import RadarChart from '@/components/charts/RadarChart'
import DataTable from '@/components/DataTable'
import { serviceStats, serviceTypes, serviceResponse, satisfactionRadar, serviceRecords } from '@/data/mock'

export default function Service() {
  const recordColumns = [
    { key: 'time', title: '时间', width: '25%' },
    { key: 'item', title: '办理事项', width: '30%' },
    { key: 'dept', title: '负责部门', width: '25%' },
    { key: 'status', title: '状态', width: '20%', render: (row: typeof serviceRecords[0]) => (
      <span className={`rounded px-1.5 py-0.5 text-[10px] ${
        row.status === '办结' ? 'bg-[var(--accent-green)]/20 text-[var(--accent-green)]' : 'bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)]'
      }`}>{row.status}</span>
    )},
  ]

  return (
    <div className="page-enter grid h-full grid-cols-12 gap-4 p-4 pt-0">
      <div className="col-span-12 grid grid-cols-4 gap-4">
        <StatCard label="本月办理" value={serviceStats.monthly} color="cyan" icon={<ClipboardCheck className="h-5 w-5" />} />
        <StatCard label="办结率" value={serviceStats.completion} unit="%" color="green" icon={<Clock className="h-5 w-5" />} />
        <StatCard label="满意度" value={serviceStats.satisfaction} digits={1} color="orange" icon={<Smile className="h-5 w-5" />} />
        <StatCard label="待处理投诉" value={serviceStats.pending} color="red" icon={<AlertCircle className="h-5 w-5" />} />
      </div>

      <div className="col-span-4 h-full">
        <Panel title="服务类型分布" className="h-full">
          <PieChart data={serviceTypes} />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="响应时效分布" className="h-full">
          <BarChart xData={serviceResponse.map((s) => s.name)} series={[{ name: '占比(%)', data: serviceResponse.map((s) => s.value), color: '#00e396' }]} />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="满意度雷达" className="h-full">
          <RadarChart indicators={satisfactionRadar.indicators.map((name) => ({ name }))} data={satisfactionRadar.values} />
        </Panel>
      </div>

      <div className="col-span-12 h-[30%]">
        <Panel title="服务办理记录" className="h-full">
          <DataTable data={serviceRecords} columns={recordColumns} scroll={false} />
        </Panel>
      </div>
    </div>
  )
}
