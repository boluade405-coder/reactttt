import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Bell, FileText, LucideIcon, MapPin, MessageSquare, Monitor, Settings, Target } from 'lucide-react'
import menuImage from '../assets/menu.png'
// SmallCarousel removed — render grid layout for all viewports

const MENU_CARDS = [
  {
    id: 'revenue',
    title: 'Tax Office Revenue',
    subLabel: 'Office analytics',
    description: 'Track revenue trends & performance.',
    path: '/revenue-analytics',
    Icon: Monitor,
  },
  {
    id: 'taxpayers',
    title: 'Taxpayers',
    subLabel: 'Medium & Emerging',
    description: 'Registrations, filings & revenue analytics by tax office.',
    path: '/taxpayers',
    Icon: FileText,
  },
  {
    id: 'performance',
    title: 'Revenue Performance',
    subLabel: 'Targets & collections',
    description: 'Targets, collections & variance analysis.',
    path: '/revenue-performance',
    Icon: Target,
  },
  {
    id: 'feedback',
    title: 'User Feedback',
    subLabel: 'Improve the system',
    description: 'Submit issues, access requests, and recommendations.',
    path: '/feedback',
    Icon: MessageSquare,
  },
  {
    id: 'map',
    title: 'Fullscreen Map',
    subLabel: 'Geographic view',
    description: 'Explore revenue distribution on a geographical map.',
    path: '/fullscreen-map',
    Icon: MapPin,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    subLabel: 'Alerts & updates',
    description: 'View system alerts, updates and notifications.',
    path: '/notifications',
    Icon: Bell,
  },
  {
    id: 'reports',
    title: 'Reports',
    subLabel: 'Performance reports',
    description: 'Generate and download performance reports.',
    path: '/reports',
    Icon: FileText,
  },
  {
    id: 'settings',
    title: 'Settings',
    subLabel: 'Application preferences',
    description: 'Configure application preferences and integrations.',
    path: '/settings',
    Icon: Settings,
  },
]

interface PortalCardProps {
  title: string
  subLabel: string
  description: string
  Icon: LucideIcon
  selected: boolean
  onClick: () => void
  className?: string
  style?: React.CSSProperties
  contentStyle?: React.CSSProperties
  animationDelay?: string
  visible?: boolean
}

const BRAND = '#8B1A1A'
const BRAND_LIGHT = '#b52525'

function PortalCard({ title, subLabel, description, Icon, selected, onClick, className = '', style, contentStyle, animationDelay, visible = true }: PortalCardProps) {
  const [hovered, setHovered] = useState(false)

  const gradientId = `portal-card-icon-gradient-${title.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`cursor-pointer flex flex-col ${className} ${visible ? 'welcome-fade-in' : 'opacity-0'}`}
      style={{
        width: '100%',
        background: `linear-gradient(to top right, ${BRAND}, ${BRAND} 40%, ${BRAND_LIGHT} 65%, ${BRAND} 100%)`,
        padding: '2px',
        borderRadius: '16px',
        boxShadow: selected
          ? '0 8px 28px rgba(139,26,26,0.50)'
          : hovered
          ? '0 6px 20px rgba(139,26,26,0.32)'
          : '0 3px 12px rgba(139,26,26,0.15)',
        transform: selected ? 'scale(1.03)' : hovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.22s ease',
        animationDelay: animationDelay,
        ...style,
      }}
    >
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff8b4a" />
            <stop offset="100%" stopColor="#8B1A1A" />
          </linearGradient>
        </defs>
      </svg>
      <div className="flex items-center justify-between px-2 py-1.5" style={{ color: '#fff' }}>
        <p
          style={{
            fontSize: '10px',
            fontWeight: 600,
            fontStyle: 'italic',
            textShadow: '2px 2px 5px rgba(0,0,0,0.3)',
            fontFamily: "'Raleway', sans-serif",
          }}
        >
          {title}
        </p>
        <ArrowRight size={12} style={{ color: '#fff' }} />
      </div>

      <div
        className="relative flex flex-col gap-1.5 overflow-hidden"
        style={{
          background: '#f7f3f3',
          borderRadius: '14px',
          padding: '10px',
          minHeight: '5.5rem',
          color: '#5a5a5a',
          fontSize: '9px',
          fontFamily: "'Raleway', sans-serif",
          flex: 1,
          display: 'flex',
          justifyContent: 'space-between',
          ...contentStyle,
        }}
      >
        <div className="pointer-events-none absolute bottom-2 right-2">
          <Icon
            size={48}
            style={{
              stroke: `url(#${gradientId})`,
              fill: 'none',
              opacity: 0.1,
              transform: 'rotate(15deg)',
            }}
          />
        </div>

        <div className="relative z-10 flex items-center gap-1.5">
          <div
            className="w-6 h-6 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(139,26,26,0.12)' }}
          >
            <Icon
              size={12}
              style={{
                stroke: `url(#${gradientId})`,
                fill: 'none',
              }}
            />
          </div>
          <span style={{ fontWeight: 600, color: BRAND, fontSize: '10px' }}>{subLabel}</span>
        </div>

        <p className="relative z-10" style={{ lineHeight: 1.4, color: '#5a5a5a' }}>{description}</p>
      </div>
    </div>
  )
}

export default function MenuPage() {
  const navigate = useNavigate()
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
    <div className="relative flex flex-col h-full" style={{ height: 'calc(100vh - 3.5rem)', overflow: 'hidden' }}>
      {/* Hero (texts only; background/overlay removed) */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center py-6 px-4 flex-shrink-0" style={{ minHeight: 110 }}>
        <div className="relative w-full h-[5.5rem]">
            <h1 className={`absolute inset-x-0 top-0 mx-auto text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight transition-all duration-500 ease-out ${showPrompt ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'}`} style={{ transitionDuration: '1000ms' }}>
            Welcome to Tax intelligence
          </h1>
            <h1 className={`absolute inset-x-0 top-0 mx-auto text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight transition-all duration-500 ease-out ${showPrompt ? 'animate-fade-up opacity-100' : 'opacity-0'}`} style={{ animationDuration: '1s', animationTimingFunction: 'ease-out', animationFillMode: 'forwards', transitionDelay: showPrompt ? '0.8s' : '0s' }}>
            What would you like to <span className="bg-gradient-to-r from-[#8B1A1A] via-[#b52525] to-[#8B1A1A] bg-clip-text text-transparent">Analyze</span> today?
          </h1>
        </div>

          <p className={`text-gray-500 text-base transition-opacity duration-500 ease-out ${showPrompt ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: showPrompt ? '0.8s' : '0s', transitionDuration: '1000ms' }}>
          Choose from the menu below to begin
        </p>
      </div>

      {/* Menu Cards Grid (single grid for all viewports) */}
      <div className="relative z-10 grid gap-3 mt-4 mx-auto max-w-[72rem] px-2 justify-items-center grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {MENU_CARDS.map((card, index) => (
          <PortalCard
            key={card.id}
            title={card.title}
            subLabel={card.subLabel}
            description={card.description}
            Icon={card.Icon}
            selected={false}
            onClick={() => navigate(card.path)}
            className="w-full min-h-[7rem] max-w-[10rem]"
            animationDelay={`${(index + 1) * 80}ms`}
          />
        ))}
      </div>
      <div className="fixed bottom-0 right-0 z-10 mb-4 mr-4">
        <div className="w-[12rem] sm:w-[14rem] md:w-[16rem] rounded-[24px] overflow-hidden shadow-xl shadow-black/20">
          <img src={menuImage} alt="Menu" className="w-full h-auto object-cover" />
        </div>
      </div>

    </div>
  )
}
