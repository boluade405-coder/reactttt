import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { NOTIFICATIONS } from '../../constants/data'
import NotificationPanel from '../features/NotificationPanel'
import NRSLogo from '../features/NRSLogo'

interface Props {
  sidebarOpen: boolean
  onSidebarToggle: () => void
  onSidebarHoverOpen: () => void
  onSidebarHoverClose: () => void
  sidebarRef: React.RefObject<HTMLDivElement>
  sidebarToggleRef: React.RefObject<HTMLButtonElement>
  darkMode: boolean
  onDarkToggle: () => void
  isMenuRoute: boolean
}

export default function Navbar({ sidebarOpen, onSidebarToggle, onSidebarHoverOpen, onSidebarHoverClose, sidebarRef, sidebarToggleRef, darkMode, onDarkToggle, isMenuRoute }: Props) {
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifs, setNotifs] = useState(NOTIFICATIONS)
  const notifRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifs.filter(n => !n.read).length

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  const dismissNotif = (id: string) => setNotifs(prev => prev.filter(n => n.id !== id))
  const selectNotif = (id: string) => {
    const notification = notifs.find(n => n.id === id)
    if (notification?.route) {
      navigate(notification.route)
      setNotifOpen(false)
    }
  }

  const navBase = darkMode
    ? 'fixed top-0 left-0 right-0 z-50 bg-[#1e293b] border-b border-[#334155] shadow-lg shadow-black/20'
    : 'fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm'

  return (
    <header className={`${navBase} transition-colors duration-300`}>
      <div className="flex items-center h-14 px-4 gap-4">

        {/* Hamburger */}
        <button
          ref={sidebarToggleRef}
          onClick={onSidebarToggle}
          onMouseEnter={onSidebarHoverOpen}
          onMouseLeave={e => {
            const target = e.relatedTarget as Node | null
            if (target && sidebarRef.current?.contains(target)) return
            onSidebarHoverClose()
          }}
          className={`p-1.5 rounded-md transition-colors flex-shrink-0 ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-600 hover:bg-transparent'}`}
          aria-label="Toggle sidebar"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round"/>
          </svg>
        </button>

        {/* NRS Logo */}
        <button
          onClick={() => navigate('/menu')}
          className="flex flex-shrink-0 items-center transition-opacity hover:opacity-90"
          aria-label="Nigeria Revenue Service home"
        >
          <NRSLogo className="h-7 sm:h-8" />
        </button>

        <div className="flex-1"/>

        {/* Dark mode toggle removed */}

        {/* Notification Bell */}
        <div ref={notifRef} className="relative flex-shrink-0">
          <button
            onClick={() => setNotifOpen(o => !o)}
            className={`relative p-2 rounded-full transition-colors ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-600 hover:bg-transparent'}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-br from-[#8B1A1A] via-[#b52525] to-[#8B1A1A] text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none shadow-sm shadow-black/20">
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <NotificationPanel
              notifications={notifs}
              onMarkAllRead={markAllRead}
              onDismiss={dismissNotif}
              onSelect={selectNotif}
            />
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-2.5 flex-shrink-0 cursor-pointer group">
          <div className="w-8 h-8 rounded-full p-[1.5px] bg-gradient-to-br from-[#8B1A1A] via-[#b52525] to-[#8B1A1A] flex items-center justify-center flex-shrink-0">
            <div className="w-full h-full rounded-full bg-[#8B1A1A] flex items-center justify-center text-white text-sm font-semibold">
              R
            </div>
          </div>
          <div className="hidden sm:block leading-tight">
            <div className={`text-xs font-semibold transition-colors ${darkMode ? 'text-slate-200' : 'text-gray-900'}`} style={{ background: 'linear-gradient(135deg, #8B1A1A 0%, #b52525 50%, #8B1A1A 100%)', WebkitBackgroundClip: 'text', color: 'transparent' }}>RUKAYAT.ABDULSALAM</div>
            <div className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>@nrs.gov.ng</div>
          </div>
        </div>
      </div>
    </header>
  )
}

