import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface GaugeChartProps {
  value: number
  name: string
  height?: string
}

export default function GaugeChart({ value, name, height = '100%' }: GaugeChartProps) {
  const option: EChartsOption = useMemo(() => ({
    series: [{
      type: 'gauge',
      startAngle: 200,
      endAngle: -20,
      min: 0,
      max: 100,
      splitNumber: 5,
      radius: '90%',
      axisLine: { lineStyle: { width: 10, color: [[value / 100, '#00f2ff'], [1, 'rgba(255,255,255,0.1)']] } },
      pointer: { itemStyle: { color: '#00f2ff' }, width: 4 },
      axisTick: { distance: -15, length: 6, lineStyle: { color: 'rgba(255,255,255,0.3)', width: 1 } },
      splitLine: { distance: -20, length: 12, lineStyle: { color: 'rgba(255,255,255,0.3)', width: 1 } },
      axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, distance: -30 },
      anchor: { show: true, size: 12, itemStyle: { color: '#00f2ff' } },
      title: { show: true, offsetCenter: [0, '70%'], color: 'rgba(255,255,255,0.8)', fontSize: 12 },
      detail: { valueAnimation: true, offsetCenter: [0, '40%'], fontSize: 24, fontWeight: 'bold', color: '#fff', formatter: '{value}%' },
      data: [{ value, name }],
    }],
  }), [value, name])

  return <ReactECharts option={option} style={{ height, width: '100%' }} />
}
