import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const MENU = [
  { label: 'Menu', path: '/menu', icon: 'grid' },
  { label: 'Revenue Analytics', path: '/revenue-analytics', icon: 'trending-up' },
  { label: 'Med. & Emerging Taxpayers', path: '/taxpayers', icon: 'users' },
  { label: 'Revenue Performance', path: '/revenue-performance', icon: 'target' },
  { label: 'User Feedback', path: '/feedback', icon: 'message-circle' },
  { label: 'Notifications', path: '/notifications', icon: 'bell' },
]
function Icon({ type, dark }: { type: string; dark?: boolean }) {
  const cls = `w-4 h-4 flex-shrink-0 ${dark ? 'text-slate-400' : 'text-gray-500'}`
  if (type === 'grid') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
  if (type === 'trending-up') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
  if (type === 'users') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  if (type === 'target') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
  if (type === 'message-circle') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  if (type === 'bell') return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
  return null
}

interface Props {
  open: boolean
  onClose: () => void
  onSidebarHoverOpen: () => void
  onSidebarHoverClose: () => void
  darkMode?: boolean
  sidebarRef: React.RefObject<HTMLDivElement>
  sidebarToggleRef: React.RefObject<HTMLButtonElement>
  isMenuRoute: boolean
}

export default function Sidebar({ open, onClose, onSidebarHoverOpen, onSidebarHoverClose, darkMode = false, sidebarRef, sidebarToggleRef, isMenuRoute }: Props) {
  const navigate = useNavigate()
  const location = useLocation()

  const sidebarBg = darkMode
    ? 'bg-[#1e293b] border-[#334155]'
    : isMenuRoute ? 'bg-white border-gray-200' : 'bg-white border-gray-200'
  const headerBorder = darkMode ? 'border-[#334155]' : isMenuRoute ? 'border-gray-100' : 'border-gray-100'
  const footerBg = darkMode
    ? 'bg-[#0f172a] border-[#334155]'
    : isMenuRoute ? 'bg-gray-50 border-gray-100' : 'bg-gray-50 border-gray-100'

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      <aside
        ref={sidebarRef}
        onMouseEnter={onSidebarHoverOpen}
        onMouseLeave={e => {
          const target = e.relatedTarget as Node | null
          if (target && (sidebarRef.current?.contains(target) || sidebarToggleRef.current?.contains(target))) return
          onSidebarHoverClose()
        }}
        className={`fixed top-14 left-0 bottom-0 z-40 w-64 border-r shadow-lg transform transition-all duration-300 ease-in-out overflow-hidden
          ${sidebarBg} ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className={`p-4 border-b flex-shrink-0 ${headerBorder}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-widest ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Navigation</p>
          </div>

          <nav className="flex-1 py-2">
            {MENU.map(item => {
              const active = location.pathname.startsWith(item.path)
              return (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); onClose() }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 text-left
                    ${active
                      ? 'text-[#8B1A1A] bg-red-50 border-r-2 border-[#8B1A1A] ' + (darkMode ? 'bg-red-950/30' : 'bg-red-50')
                      : darkMode
                        ? 'text-slate-300 hover:bg-slate-700/50 hover:text-slate-100'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                >
                  <Icon type={item.icon} dark={darkMode && !active} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className={`p-4 border-t flex-shrink-0 ${footerBg}`}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8B1A1A] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">R</div>
              <div className="leading-tight flex-1 min-w-0">
                <div className={`text-xs font-semibold truncate ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>RUKAYAT.ABDULSALAM</div>
                <div className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>@nrs.gov.ng</div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}