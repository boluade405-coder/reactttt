import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useIsMobile } from '../hooks/use-mobile'
import SmallCarousel from '../components/ui/SmallCarousel'
import heroRevenue from '../assets/hero-revenue.jpg'
import heroTaxpayers from '../assets/hero-taxpayers.jpg'
import menuHeroBg from '../assets/menu-hero-bg.jpg'

const MENU_CARDS = [
  {
    id: 'revenue',
    title: 'Tax Office Revenue Performance',
    subtitle: 'Track revenue trends & performance.',
    path: '/revenue-analytics',
    image: heroRevenue,
    icon: 'trend',
    iconBg: '#fff',
  },
  {
    id: 'taxpayers',
    title: 'Medium & Emerging Taxpayers',
    subtitle: 'Registrations, filings & revenue analytics by tax office.',
    path: '/taxpayers',
    image: heroTaxpayers,
    icon: 'doc',
    iconBg: '#fff',
  },
  {
    id: 'performance',
    title: 'Revenue Performance',
    subtitle: 'Targets, collections & variance analysis.',
    path: '/revenue-performance',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&auto=format',
    icon: 'target',
    iconBg: '#fff',
  },
  {
    id: 'feedback',
    title: 'User Feedback',
    subtitle: 'Submit issues, access requests, and recommendations.',
    path: '/feedback',
    image: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&h=400&fit=crop&auto=format',
    icon: 'chat',
    iconBg: '#fff',
  },
  {
    id: 'map',
    title: 'Fullscreen Map',
    subtitle: 'Explore revenue distribution on a geographical map.',
    path: '/fullscreen-map',
    image: heroRevenue,
    icon: 'target',
    iconBg: '#fff',
  },
  {
    id: 'ticker',
    title: 'Stock & Tickers',
    subtitle: 'Live revenue feeds and ticker overview.',
    path: '/stock-ticker',
    image: heroTaxpayers,
    icon: 'trend',
    iconBg: '#fff',
  },
  {
    id: 'reports',
    title: 'Reports',
    subtitle: 'Generate and download performance reports.',
    path: '/reports',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=400&fit=crop&auto=format',
    icon: 'doc',
    iconBg: '#fff',
  },
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'Configure application preferences and integrations.',
    path: '/settings',
    image: 'https://images.unsplash.com/photo-1508385082359-f2a9b6b6f4b6?w=800&h=400&fit=crop&auto=format',
    icon: 'chat',
    iconBg: '#fff',
  },
]

function MenuIcon({ type }: { type: string }) {
  const cls = "w-8 h-8 text-white"
  if (type === 'trend') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
  if (type === 'doc') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
  if (type === 'target') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
  if (type === 'chat') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  return null
}

export default function MenuPage() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [visible, setVisible] = useState(false)
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(t)
  }, [])

  useEffect(() => {
    if (visible) {
      const timer = window.setTimeout(() => setShowPrompt(true), 800)
      return () => window.clearTimeout(timer)
    }
  }, [visible])

  return (
    <div className="space-y-6" style={{ minHeight: '100vh', overflow: 'auto' }}>
      {/* Hero (texts only; background/overlay removed) */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center py-16 px-4" style={{ minHeight: 160 }}>
        <div className="relative w-full h-[5.5rem]">
            <h1 className={`absolute inset-x-0 top-0 mx-auto text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight transition-all duration-500 ease-out ${showPrompt ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'}`} style={{ transitionDuration: '1000ms' }}>
            Welcome to Tax intelligence
          </h1>
            <h1 className={`absolute inset-x-0 top-0 mx-auto text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight transition-all duration-500 ease-out ${showPrompt ? 'animate-fade-up opacity-100' : 'opacity-0'}`} style={{ animationDuration: '1s', animationTimingFunction: 'ease-out', animationFillMode: 'forwards', transitionDelay: showPrompt ? '0.8s' : '0s' }}>
            What would you like to <span className="text-[#8B1A1A]">Analyze</span> today?
          </h1>
        </div>

          <p className={`text-gray-500 text-base transition-opacity duration-500 ease-out ${showPrompt ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: showPrompt ? '0.8s' : '0s', transitionDuration: '1000ms' }}>
          Choose from the menu below to begin
        </p>
      </div>

      {/* Menu Cards Grid */}
        {isMobile ? (
          <div className="flex justify-center">
            <SmallCarousel>
            {MENU_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => navigate(card.path)}
                aria-label={card.title}
                className="group flex flex-col items-center gap-1 border-none bg-transparent p-1 rounded-2xl transition-transform duration-200 hover:scale-[1.02]"
                style={{ animationDelay: `${180 + idx * 120}ms` }}
              >
                <div className="relative w-[72px] h-[72px]">
                  <div className="absolute inset-0 rounded-[20px] translate-x-[4px] translate-y-[4px]" style={{ background: 'rgba(214,48,49,0.24)' }} />
                  <div className="relative w-full h-full rounded-[20px] flex items-center justify-center shadow-md" style={{ background: 'linear-gradient(145deg, #d63031, #8B1A1A)' }}>
                    <MenuIcon type={card.icon} />
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight" style={{ color: '#1a1a1a', fontFamily: "'Raleway', sans-serif", fontWeight: 600 }}>
                  {card.title}
                </span>
              </button>
            ))}
            </SmallCarousel>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="grid grid-cols-3 gap-x-3 gap-y-3" style={{ padding: '0 1rem' }}>
            {MENU_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => navigate(card.path)}
                aria-label={card.title}
                className="group flex flex-col items-center gap-1 border-none bg-transparent p-1 rounded-2xl transition-transform duration-200 hover:scale-[1.02]"
                style={{ animationDelay: `${180 + idx * 120}ms` }}
              >
                <div className="relative w-[72px] h-[72px]">
                  <div className="absolute inset-0 rounded-[20px] translate-x-[4px] translate-y-[4px]" style={{ background: 'rgba(214,48,49,0.24)' }} />
                  <div className="relative w-full h-full rounded-[20px] flex items-center justify-center shadow-md" style={{ background: 'linear-gradient(145deg, #d63031, #8B1A1A)' }}>
                    <MenuIcon type={card.icon} />
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight" style={{ color: '#1a1a1a', fontFamily: "'Raleway', sans-serif", fontWeight: 600 }}>
                  {card.title}
                </span>
              </button>
            ))}
            </div>
          </div>
        )}


    </div>
  )
}
