import { useEffect, useState, useRef } from 'react'
import { formatNumber } from '@/utils/format'

interface StatCardProps {
  label: string
  value: number
  unit?: string
  digits?: number
  color?: 'cyan' | 'blue' | 'orange' | 'green' | 'red'
  icon?: React.ReactNode
}

const colorMap = {
  cyan: 'text-[var(--accent-cyan)] shadow-[var(--accent-cyan)]',
  blue: 'text-[var(--accent-blue)] shadow-[var(--accent-blue)]',
  orange: 'text-[var(--accent-orange)] shadow-[var(--accent-orange)]',
  green: 'text-[var(--accent-green)] shadow-[var(--accent-green)]',
  red: 'text-[var(--accent-red)] shadow-[var(--accent-red)]',
}

export default function StatCard({ label, value, unit = '', digits = 0, color = 'cyan', icon }: StatCardProps) {
  const [display, setDisplay] = useState(0)
  const startTime = useRef<number | null>(null)
  const duration = 1200

  useEffect(() => {
    let raf: number
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * easeOut)
      if (progress < 1) {
        raf = requestAnimationFrame(animate)
      }
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [value])

  return (
    <div className="glass-panel relative flex items-center gap-3 rounded-lg p-3">
      {icon && <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ${colorMap[color].split(' ')[0]}`}>{icon}</div>}
      <div>
        <div className="text-xs text-[var(--text-secondary)]">{label}</div>
        <div className={`font-digits text-2xl font-bold ${colorMap[color].split(' ')[0]}`}>
          {formatNumber(display, digits)}
          <span className="ml-1 text-xs font-normal text-[var(--text-secondary)]">{unit}</span>
        </div>
      </div>
    </div>
  )
}
