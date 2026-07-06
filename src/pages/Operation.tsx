import { Building2, Wifi, Zap, AlertTriangle } from 'lucide-react'
import Panel from '@/components/Panel'
import StatCard from '@/components/StatCard'
import GaugeChart from '@/components/charts/GaugeChart'
import BarChart from '@/components/charts/BarChart'
import LineChart from '@/components/charts/LineChart'
import DataTable from '@/components/DataTable'
import { operationStats, spaceOccupancy, deviceStatus, energyTrend } from '@/data/mock'

export default function Operation() {
  const deviceColumns = [
    { key: 'name', title: '系统名称', width: '35%' },
    { key: 'value', title: '数量', width: '25%', render: (row: typeof deviceStatus[0]) => (
      <span className="font-digits text-[var(--accent-cyan)]">{row.value}</span>
    )},
    { key: 'status', title: '状态', width: '40%', render: (row: typeof deviceStatus[0]) => (
      <span className={`rounded px-1.5 py-0.5 text-[10px] ${
        row.status === '正常' ? 'bg-[var(--accent-green)]/20 text-[var(--accent-green)]' : 'bg-[var(--accent-red)]/20 text-[var(--accent-red)]'
      }`}>{row.status}</span>
    )},
  ]

  return (
    <div className="page-enter grid h-full grid-cols-12 gap-4 p-4 pt-0">
      <div className="col-span-12 grid grid-cols-4 gap-4">
        <StatCard label="空间出租率" value={operationStats.occupancy} unit="%" color="cyan" icon={<Building2 className="h-5 w-5" />} />
        <StatCard label="设备在线率" value={operationStats.deviceOnline} unit="%" color="green" icon={<Wifi className="h-5 w-5" />} />
        <StatCard label="能耗总量" value={operationStats.energyTotal} unit="万kWh" color="orange" icon={<Zap className="h-5 w-5" />} />
        <StatCard label="安防告警" value={operationStats.alerts} color="red" icon={<AlertTriangle className="h-5 w-5" />} />
      </div>

      <div className="col-span-3 h-full">
        <Panel title="空间出租率" className="h-full">
          <GaugeChart value={operationStats.occupancy} name="出租率" />
        </Panel>
      </div>

      <div className="col-span-5 h-full">
        <Panel title="各楼宇出租情况" className="h-full">
          <BarChart xData={spaceOccupancy.map((s) => s.name)} series={[{ name: '出租率(%)', data: spaceOccupancy.map((s) => s.value), color: '#2b7bff' }]} />
        </Panel>
      </div>

      <div className="col-span-4 h-full">
        <Panel title="设备运行状态" className="h-full">
          <DataTable data={deviceStatus} columns={deviceColumns} scroll={false} />
        </Panel>
      </div>

      <div className="col-span-12 h-[30%]">
        <Panel title="能耗与成本趋势" className="h-full">
          <LineChart
            xData={energyTrend.months}
            series={[
              { name: '成本(万元)', data: energyTrend.cost, color: '#ff9f2e', area: true },
              { name: '能耗(万kWh)', data: energyTrend.energy, color: '#00f2ff', area: true },
            ]}
          />
        </Panel>
      </div>
    </div>
  )
}
