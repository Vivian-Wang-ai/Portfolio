import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface RadarChartProps {
  indicators: { name: string; max?: number }[]
  data: number[]
  name?: string
  height?: string
}

export default function RadarChart({ indicators, data, name = '满意度', height = '100%' }: RadarChartProps) {
  const option: EChartsOption = useMemo(() => ({
    tooltip: { backgroundColor: 'rgba(12,32,66,0.9)', borderColor: 'rgba(0,242,255,0.3)', textStyle: { color: '#fff' } },
    radar: {
      indicator: indicators.map((i) => ({ name: i.name, max: i.max || 100 })),
      shape: 'polygon',
      splitNumber: 4,
      axisName: { color: 'rgba(255,255,255,0.7)', fontSize: 10 },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      splitArea: { areaStyle: { color: ['rgba(0,242,255,0.02)', 'rgba(0,242,255,0.05)'] } },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [{
      type: 'radar',
      data: [{
        value: data,
        name,
        areaStyle: { color: 'rgba(0,242,255,0.25)' },
        lineStyle: { color: '#00f2ff', width: 2 },
        itemStyle: { color: '#00f2ff' },
      }],
    }],
  }), [indicators, data, name])

  return <ReactECharts option={option} style={{ height, width: '100%' }} />
}
