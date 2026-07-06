import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface LineBarChartProps {
  xData: string[]
  barData: number[]
  lineData: number[]
  barName?: string
  lineName?: string
  barColor?: string
  lineColor?: string
  height?: string
}

export default function LineBarChart({ xData, barData, lineData, barName = '入园', lineName = '出园', barColor = '#00f2ff', lineColor = '#ff9f2e', height = '100%' }: LineBarChartProps) {
  const option: EChartsOption = useMemo(() => ({
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(12,32,66,0.9)', borderColor: 'rgba(0,242,255,0.3)', textStyle: { color: '#fff' } },
    grid: { left: '10%', right: '8%', top: '18%', bottom: '12%' },
    legend: { top: 0, textStyle: { color: 'rgba(255,255,255,0.7)', fontSize: 10 }, itemWidth: 10, itemHeight: 10 },
    xAxis: { type: 'category', data: xData, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 } },
    yAxis: [
      { type: 'value', name: '车辆', nameTextStyle: { color: 'rgba(255,255,255,0.5)', fontSize: 10 }, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } } },
      { type: 'value', name: '车辆', nameTextStyle: { color: 'rgba(255,255,255,0.5)', fontSize: 10 }, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }, axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10 }, splitLine: { show: false } },
    ],
    series: [
      {
        name: barName,
        type: 'bar',
        data: barData,
        itemStyle: { color: barColor, borderRadius: [4, 4, 0, 0] },
        barWidth: '35%',
      },
      {
        name: lineName,
        type: 'line',
        yAxisIndex: 1,
        data: lineData,
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: lineColor, width: 2 },
        itemStyle: { color: lineColor },
      },
    ],
  }), [xData, barData, lineData, barName, lineName, barColor, lineColor])

  return <ReactECharts option={option} style={{ height, width: '100%' }} />
}
