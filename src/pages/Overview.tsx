import { Car, Users, Droplets, Zap } from 'lucide-react'
import Panel from '@/components/Panel'
import StatCard from '@/components/StatCard'
import DataTable from '@/components/DataTable'
import ParkScene from '@/components/ParkScene'
import PieChart from '@/components/charts/PieChart'
import LineBarChart from '@/components/charts/LineBarChart'
import LineChart from '@/components/charts/LineChart'
import BarChart from '@/components/charts/BarChart'
import { overviewStats, carFlowData, pedestrianFlowData, carRecords, pedestrianRecords, energyData } from '@/data/mock'

export default function Overview() {
  const parkingPie = [
    { name: '已使用', value: overviewStats.parking.used },
    { name: '剩余', value: overviewStats.parking.free },
  ]

  const recordColumns = [
    { key: 'time', title: '时间', width: '40%' },
    { key: 'gate', title: '道闸名称', width: '35%' },
    { key: 'type', title: '告警类型', width: '25%', render: (row: typeof carRecords[0]) => (
      <span className={`${row.type === '温度警告' ? 'text-[var(--accent-orange)]' : row.type === '电流异常' ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-red)]'}`}>
        {row.type}
      </span>
    )},
  ]

  return (
    <div className="page-enter grid h-full grid-cols-12 gap-4 p-4 pt-0">
      {/* 左侧面板 */}
      <div className="col-span-3 flex h-full flex-col gap-4">
        <Panel title="车位占比" className="h-[34%]" icon={<Car className="h-4 w-4" />}>
          <div className="relative h-full">
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="font-digits text-2xl font-bold text-white">{overviewStats.parking.total}</div>
              <div className="text-[10px] text-[var(--text-secondary)]">总车位</div>
            </div>
            <PieChart data={parkingPie} radius={['50%', '75%']} center={['50%', '50%']} showLegend={false} />
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-4 text-xs">
              <div className="text-center">
                <div className="font-digits text-[var(--accent-cyan)]">{overviewStats.parking.used}</div>
                <div className="text-[var(--text-secondary)]">已使用</div>
              </div>
              <div className="text-center">
                <div className="font-digits text-[var(--accent-orange)]">{overviewStats.parking.free}</div>
                <div className="text-[var(--text-secondary)]">剩余</div>
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="实时车流量" className="h-[34%]" icon={<Car className="h-4 w-4" />}>
          <LineBarChart xData={carFlowData.hours} barData={carFlowData.in} lineData={carFlowData.out} barName="入园" lineName="出园" />
        </Panel>

        <Panel title="(车行) 进出记录" className="h-[32%]" icon={<Car className="h-4 w-4" />}>
          <DataTable data={carRecords} columns={recordColumns} />
        </Panel>
      </div>

      {/* 中间 3D 场景 */}
      <div className="col-span-6 flex h-full flex-col gap-4">
        <div className="glass-panel panel-glow relative flex-1 rounded-lg p-1">
          <ParkScene />
        </div>

        {/* 底部面板 */}
        <div className="grid h-[24%] grid-cols-2 gap-4">
          <Panel title="用电统计" icon={<Zap className="h-4 w-4" />}>
            <BarChart xData={energyData.months} series={[{ name: '用电量(万度)', data: energyData.electricity, color: '#00f2ff' }]} />
          </Panel>
          <Panel title="用水统计" icon={<Droplets className="h-4 w-4" />}>
            <BarChart xData={energyData.months} series={[{ name: '用水量(万吨)', data: energyData.water, color: '#00e396' }]} />
          </Panel>
        </div>
      </div>

      {/* 右侧面板 */}
      <div className="col-span-3 flex h-full flex-col gap-4">
        <Panel title="人员统计" className="h-[26%]" icon={<Users className="h-4 w-4" />}>
          <div className="grid grid-cols-2 gap-3">
            <StatCard label="总人数" value={overviewStats.people.total} color="cyan" />
            <StatCard label="员工" value={overviewStats.people.staff} color="blue" />
            <StatCard label="今日访客" value={overviewStats.people.visitorsToday} color="orange" />
            <StatCard label="本周访客" value={overviewStats.people.visitorsWeek} color="green" />
          </div>
        </Panel>

        <Panel title="实时人流量" className="h-[34%]" icon={<Users className="h-4 w-4" />}>
          <LineChart
            xData={pedestrianFlowData.hours}
            series={[
              { name: '1号门入园', data: pedestrianFlowData.gate1In, color: '#00f2ff' },
              { name: '1号门出园', data: pedestrianFlowData.gate1Out, color: '#ff9f2e' },
              { name: '2号门入园', data: pedestrianFlowData.gate2In, color: '#00e396' },
              { name: '2号门出园', data: pedestrianFlowData.gate2Out, color: '#ff4560' },
            ]}
          />
        </Panel>

        <Panel title="(人行) 进出记录" className="h-[40%]" icon={<Users className="h-4 w-4" />}>
          <DataTable data={pedestrianRecords} columns={recordColumns} />
        </Panel>
      </div>
    </div>
  )
}
