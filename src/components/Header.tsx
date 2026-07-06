import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Sun, User } from 'lucide-react'
import { useDashboardStore } from '@/store/dashboardStore'
import { formatDateTime } from '@/utils/format'

const navItems = [
  { path: '/investment', label: '招商分析' },
  { path: '/enterprise', label: '企业分析' },
  { path: '/', label: '运营分析' },
  { path: '/operation', label: '运营分析' },
  { path: '/service', label: '服务分析' },
]

export default function Header() {
  const { currentTime, setCurrentTime } = useDashboardStore()
  const location = useLocation()

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [setCurrentTime])

  return (
    <header className="relative flex h-[88px] w-full items-center justify-between px-6">
      {/* 背景装饰 */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="header-line absolute bottom-0 left-0 right-0 h-[1px]" />
        <div className="absolute left-1/2 top-0 h-full w-[60%] -translate-x-1/2 bg-gradient-to-b from-[rgba(0,121,255,0.12)] to-transparent" style={{ clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0 100%)' }} />
      </div>

      {/* 左侧标题 */}
      <div className="z-10 flex items-center gap-3">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold tracking-wider text-white" style={{ textShadow: '0 0 12px rgba(0,242,255,0.5)' }}>
            生物医药园区驾驶舱
          </h1>
          <span className="text-xs tracking-[0.3em] text-[var(--accent-cyan)]">BIO-PHARMA PARK COMMAND CENTER</span>
        </div>
      </div>

      {/* 中部导航 */}
      <nav className="z-10 flex items-center gap-1">
        {navItems
          .filter((item) => item.path !== '/')
          .map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative px-6 py-2 text-sm font-medium transition-all duration-300 ${
                  (isActive || (item.path === '/operation' && location.pathname === '/'))
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {(isActive || (item.path === '/operation' && location.pathname === '/')) && (
                    <span className="absolute bottom-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
      </nav>

      {/* 右侧信息 */}
      <div className="z-10 flex items-center gap-6">
        <div className="text-right">
          <div className="font-digits text-lg font-semibold text-white">{formatDateTime(currentTime)}</div>
        </div>
        <div className="flex items-center gap-2 text-[var(--text-secondary)]">
          <Sun className="h-5 w-5 text-[var(--accent-orange)]" />
          <span className="font-digits text-lg">17°C</span>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-cyan)]">
            <User className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm text-white">管理员</span>
        </div>
      </div>
    </header>
  )
}
