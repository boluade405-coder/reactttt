import { BarChart3, Monitor, ArrowRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NRSLogo from '../components/features/NRSLogo'
import KPIcardBg from '../assets/KPIcard.png'
import {
  MONTHLY_REVENUE,
  TAXPAYERS,
  TOP_TAX_TYPES,
  formatCurrency,
  formatLargeNumber,
} from '../constants/data'

type Destination = 'dashboard' | 'menu'

const destinations: Array<{
  id: Destination
  title: string
  description: string
  icon: typeof Monitor
}> = [
  {
    id: 'dashboard',
    title: 'Display Mode',
    description: 'View the revenue performance dashboard and current collection activity.',
    icon: Monitor,
  },
  {
    id: 'menu',
    title: 'Analytical Portal',
    description: 'Access NRS analytics, taxpayer tools, performance views, and reports.',
    icon: BarChart3,
  },
]

export default function WelcomePage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<Destination | null>(null)
  const [insightIndex, setInsightIndex] = useState(0)
  const [insightVisible, setInsightVisible] = useState(true)

  const revenueSeries = useMemo(() => MONTHLY_REVENUE.slice(0, 7), [])
  const totalYTDCollection = useMemo(
    () => revenueSeries.reduce((sum, item) => sum + item.revenue, 0),
    [revenueSeries],
  )
  const totalYTDTarget = useMemo(
    () => revenueSeries.reduce((sum, item) => sum + item.target, 0),
    [revenueSeries],
  )
  const ytdPercent = Math.round((totalYTDTarget ? totalYTDCollection / totalYTDTarget : 0) * 100)

  const counts = useMemo(
    () => ({
      total: TAXPAYERS.length,
      filed: TAXPAYERS.filter(tp => tp.status === 'Filed').length,
      pending: TAXPAYERS.filter(tp => tp.status === 'Pending').length,
      overdue: TAXPAYERS.filter(tp => tp.status === 'Overdue').length,
    }),
    [],
  )
  const filingRate = Math.round((counts.filed / counts.total) * 100)

  const aiInsights = [
    `YTD collections have reached ₦${formatLargeNumber(totalYTDCollection * 1_000_000)} across ${revenueSeries.length} months, with a target coverage of ${ytdPercent}%.`,
    `${counts.total} taxpayers are currently registered. ${counts.filed} have filed, placing the filing rate at ${filingRate}%.`,
    `${counts.pending} taxpayer${counts.pending !== 1 ? 's are' : ' is'} pending a filing decision and should be reviewed this cycle.`,
    `${counts.overdue} taxpayer${counts.overdue !== 1 ? 's are' : ' is'} overdue for filing. High-risk accounts need immediate follow-up.`,
    `Top tax type this period is ${TOP_TAX_TYPES[0]?.name ?? 'N/A'}, driving the highest share of revenue. Last updated ${new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}.`,
  ]

  useEffect(() => {
    let fadeTimer: number | undefined
    const rotationTimer = window.setInterval(() => {
      setInsightVisible(false)
      fadeTimer = window.setTimeout(() => {
        setInsightIndex((current) => (current + 1) % aiInsights.length)
        setInsightVisible(true)
      }, 450)
    }, 6500)

    return () => {
      window.clearInterval(rotationTimer)
      if (fadeTimer) window.clearTimeout(fadeTimer)
    }
  }, [aiInsights.length])

  const continueToSelection = () => {
    if (!selected) return
    navigate(selected === 'dashboard' ? '/dashboard' : '/menu')
  }

  return (
    <div className="relative min-h-screen overflow-hidden text-[#2d374b]">
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1680px] flex-col px-6 sm:px-10 lg:px-16">
        <header className="flex h-20 items-center welcome-fade-in" style={{ animationDelay: '80ms' }}>
          <NRSLogo className="h-8 sm:h-9" />
        </header>

        <main className="flex flex-1 items-center py-10 lg:py-14">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(560px,0.95fr)] lg:gap-20">
            <section className="max-w-3xl welcome-fade-in" style={{ animationDelay: '180ms' }}>
              <p className="text-lg font-medium text-slate-500">Welcome to NRS</p>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.05] text-[#2d374b] sm:text-5xl lg:text-6xl">
                What would you like to do <span className="text-[#941b1b]">today?</span>
              </h1>
              <div className="mt-5 flex items-start gap-2 rounded-xl bg-transparent px-2 py-2 sm:px-3 sm:py-2.5">
                <div className="mt-0.5 flex h-6 w-6 sm:h-7 sm:w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#8B1A1A]/10">
                  <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#8B1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-0.5 text-[8px] sm:text-[9px] font-semibold uppercase tracking-widest text-[#8B1A1A]/80" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>AI INSIGHT</p>
                  <div className="relative min-h-[2rem] sm:min-h-[2.5rem]">
                    <p
                      key={insightIndex}
                      className={`absolute inset-x-0 top-0 text-[11px] sm:text-xs font-medium leading-relaxed text-[#2d374b] transition-all duration-500 ${
                        insightVisible ? 'animate-fade-up opacity-100' : '-translate-y-2 opacity-0'
                      }`}
                      style={{ textShadow: '0 1px 4px rgba(0,0,0,0.10)' }}
                    >
                      {aiInsights[insightIndex]}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Choose a workspace" className="justify-self-stretch welcome-fade-in" style={{ animationDelay: '260ms' }}>
              <div className="grid gap-4 sm:grid-cols-2">
                {destinations.map((destination, index) => {
                  const Icon = destination.icon
                  const isSelected = selected === destination.id

                  return (
                    <button
                      key={destination.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelected(destination.id)}
                      className={`group relative text-left rounded-xl p-4 transition-all duration-200 cursor-pointer focus:outline-none overflow-hidden hover:-translate-y-1 hover:bg-gradient-to-br hover:from-[#8B1A1A] hover:via-[#b52525] hover:to-[#8B1A1A] hover:border-transparent hover:text-white welcome-fade-in ${
                        isSelected ? 'text-white shadow-[0_14px_28px_rgba(148,27,27,0.14)] border-2 border-transparent bg-gradient-to-br from-[#8B1A1A] via-[#b52525] to-[#8B1A1A]' : 'shadow-[0_14px_28px_rgba(15,23,42,0.12)] border-[1.5px] border-[rgba(200,200,200,0.6)] bg-white/75'
                      }`}
                      style={{
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                        boxShadow: isSelected ? '0 6px 24px rgba(139,26,26,0.14)' : '0 3px 12px rgba(0,0,0,0.07)',
                        animationDelay: `${180 + index * 120}ms`,
                      }}
                    >
                      <div className="absolute inset-0 rounded-xl pointer-events-none" style={{ backgroundImage: `url(${KPIcardBg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15 }} />
                      <div
                        className={`absolute top-3 right-3 transition-colors duration-200 ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}
                      >
                        <ArrowRight size={13} />
                      </div>

                      <div
                        className={`relative w-9 h-9 rounded-xl flex items-center justify-center mb-3 shadow transition-colors duration-200 ${isSelected ? 'bg-white/20' : 'bg-white/95 group-hover:bg-white/20'}`}
                        style={{ boxShadow: '0 2px 6px rgba(0,0,0,0.09)' }}
                      >
                        <Icon className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-[#8B1A1A] group-hover:text-white'}`} aria-hidden="true" />
                      </div>

                      <h3
                        className={`relative font-bold text-sm mb-1 transition-colors duration-200 ${isSelected ? 'text-white' : 'text-[#2d3748] group-hover:text-white'}`}
                      >
                        {destination.title}
                      </h3>
                      <p
                        className={`relative text-[11px] leading-relaxed transition-colors duration-200 ${isSelected ? 'text-white/90' : 'text-[#6b7280] group-hover:text-white/90'}`}
                      >
                        {destination.description}
                      </p>
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 flex justify-center sm:justify-end">
                <button
                  className="px-10 py-2.5 rounded-xl font-semibold text-white text-sm transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed welcome-fade-in"
                  style={{
                    background: 'linear-gradient(135deg, #8B1A1A 0%, #b52525 50%, #8B1A1A 100%)',
                    boxShadow: '0 4px 14px rgba(139,26,26,0.28)',
                    minWidth: '160px',
                    animationDelay: '420ms',
                  }}
                  disabled={!selected}
                  onClick={continueToSelection}
                >
                  Continue
                </button>
              </div>

            </section>
          </div>
        </main>

        <footer className="relative py-3 welcome-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="mx-auto flex w-full max-w-[1183px] items-center justify-center gap-4 rounded-3xl bg-transparent px-2 py-2">
            <div
              className="flex flex-none items-center justify-center text-center leading-none w-full max-w-[680px]"
              style={{
                fontFamily: 'Raleway',
                fontStyle: 'normal',
                fontWeight: 300,
                fontSize: 'clamp(0.75rem, 1.2vw, 1rem)',
                letterSpacing: '0.13em',
                color: '#585757',
                textShadow: '0px 4px 4px rgba(255, 249, 249, 0.25)',
              }}
            >
              NIGERIAN REVENUE SERVICE
            </div>

            <div className="hidden h-0 w-[52px] flex-none rotate-90 sm:block" />

          </div>
        </footer>
      </div>
    </div>
  )
}
