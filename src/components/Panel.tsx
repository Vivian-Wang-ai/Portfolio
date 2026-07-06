import type { ReactNode } from 'react'

interface PanelProps {
  title: string
  children: ReactNode
  className?: string
  icon?: ReactNode
}

export default function Panel({ title, children, className = '', icon }: PanelProps) {
  return (
    <div className={`glass-panel panel-glow relative rounded-lg p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <span className="text-[var(--accent-cyan)]">{icon}</span>}
          <h3 className="tech-title text-base text-white">{title}</h3>
        </div>
      </div>
      <div className="h-[calc(100%-40px)]">{children}</div>
    </div>
  )
}
