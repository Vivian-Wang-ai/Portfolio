import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface LineChartProps {
  xData: string[]
  series: { name: string; data: number[]; color?: string; area?: boolean }[]
  height?: string
}

export default function LineChart({ xData, series, height = '100%' }: LineChartProps) {
  const palette = ['#00f2ff', '#ff9f2e', '#00e396', '#ff4560', '#775dd0', '#2b7bff']

  const option: EChartsOption = useMemo(() => ({
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(12,32,66,0.9)', borderColor: 'rgba(0,242,255,0.3)', textStyle: { color: '#fff' } },
    grid: { left: '10%', right: '6%', top: '18%', bottom: '12%' },
    legend: { top: 0, textStyle: { color: 'rgba(255,255,255,0.7)', fontSize: 10 }, itemWidth: 14, itemHeight: 4 },
    xAxis: { type: 'category', data: xData, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 } },
    yAxis: { type: 'value', axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } } },
    series: series.map((s, idx) => ({
      name: s.name,
      type: 'line',
      smooth: true,
      data: s.data,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { color: s.color || palette[idx % palette.length], width: 2 },
      itemStyle: { color: s.color || palette[idx % palette.length] },
      areaStyle: s.area ? {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: `${s.color || palette[idx % palette.length]}66` },
            { offset: 1, color: `${s.color || palette[idx % palette.length]}05` },
          ],
        },
      } : undefined,
    })),
  }), [xData, series])

  return <ReactECharts option={option} style={{ height, width: '100%' }} />
}
