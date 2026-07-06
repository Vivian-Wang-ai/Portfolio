import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface PieChartProps {
  data: { name: string; value: number }[]
  radius?: string[]
  center?: string[]
  roseType?: 'radius' | 'area' | false
  height?: string
  showLegend?: boolean
}

export default function PieChart({ data, radius = ['40%', '70%'], center = ['50%', '55%'], roseType = false, height = '100%', showLegend = true }: PieChartProps) {
  const option: EChartsOption = useMemo(() => ({
    tooltip: { trigger: 'item', backgroundColor: 'rgba(12,32,66,0.9)', borderColor: 'rgba(0,242,255,0.3)', textStyle: { color: '#fff' } },
    legend: showLegend ? { bottom: 0, textStyle: { color: 'rgba(255,255,255,0.7)', fontSize: 10 }, itemWidth: 10, itemHeight: 10 } : undefined,
    series: [{
      type: 'pie',
      radius,
      center,
      roseType: roseType || undefined,
      itemStyle: { borderRadius: 4, borderColor: '#030816', borderWidth: 2 },
      label: { color: 'rgba(255,255,255,0.8)', fontSize: 11 },
      labelLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } },
      data: data.map((item, idx) => ({
        ...item,
        itemStyle: {
          color: ['#00f2ff', '#2b7bff', '#ff9f2e', '#00e396', '#ff4560', '#775dd0'][idx % 6],
        },
      })),
    }],
  }), [data, radius, center, roseType, showLegend])

  return <ReactECharts option={option} style={{ height, width: '100%' }} />
}
