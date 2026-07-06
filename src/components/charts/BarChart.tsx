import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface BarChartProps {
  xData: string[]
  series: { name: string; data: number[]; color?: string; stack?: string }[]
  height?: string
  horizontal?: boolean
}

export default function BarChart({ xData, series, height = '100%', horizontal = false }: BarChartProps) {
  const palette = ['#00f2ff', '#2b7bff', '#ff9f2e', '#00e396', '#ff4560', '#775dd0']

  const option: EChartsOption = useMemo(() => ({
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(12,32,66,0.9)', borderColor: 'rgba(0,242,255,0.3)', textStyle: { color: '#fff' } },
    grid: { left: '12%', right: '6%', top: '18%', bottom: '15%' },
    legend: { top: 0, textStyle: { color: 'rgba(255,255,255,0.7)', fontSize: 10 }, itemWidth: 10, itemHeight: 10 },
    xAxis: horizontal
      ? { type: 'value', axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } } }
      : { type: 'category', data: xData, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 } },
    yAxis: horizontal
      ? { type: 'category', data: xData, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 } }
      : { type: 'value', axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } } },
    series: series.map((s, idx) => ({
      name: s.name,
      type: 'bar',
      stack: s.stack,
      data: s.data,
      itemStyle: {
        color: s.color || palette[idx % palette.length],
        borderRadius: horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0],
      },
      barWidth: horizontal ? '50%' : '30%',
    })),
  }), [xData, series, horizontal])

  return <ReactECharts option={option} style={{ height, width: '100%' }} />
}
