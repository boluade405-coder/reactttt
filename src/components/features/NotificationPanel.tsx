import React from 'react'
import type { Notification } from '../../types'

function NotifIcon({ type }: { type: string }) {
  if (type === 'warning') return (
    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
      <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    </div>
  )
  if (type === 'info') return (
    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
      <svg className="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
    </div>
  )
  if (type === 'success') return (
    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
      <svg className="w-4 h-4 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    </div>
  )
  return (
    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
      <svg className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
      </svg>
    </div>
  )
}

interface Props {
  notifications: Notification[]
  onMarkAllRead: () => void
  onDismiss: (id: string) => void
  onSelect?: (id: string) => void
}

export default function NotificationPanel({ notifications, onMarkAllRead, onDismiss, onSelect }: Props) {
  return (
    <div className="notif-panel">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900">Notifications</span>
          <span className="bg-[#8B1A1A] text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
            {notifications.filter(n => !n.read).length}
          </span>
        </div>
        <button
          onClick={onMarkAllRead}
          className="text-[#8B1A1A] text-xs font-medium hover:underline flex items-center gap-1"
        >
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Mark all read
        </button>
      </div>
      <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
        {notifications.map(n => (
          <div
            key={n.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelect?.(n.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onSelect?.(n.id)
              }
            }}
            className={`px-4 py-3 flex gap-3 relative transition-colors cursor-pointer ${n.read ? 'bg-white' : 'bg-gray-50/60'}`}
          >
            <NotifIcon type={n.type} />
            <div className="flex-1 min-w-0 pr-6">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-sm font-semibold text-gray-900">{n.title}</span>
                {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-[#8B1A1A] flex-shrink-0"/>}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{n.message}</p>
              <span className="text-[11px] text-gray-400 mt-1 block">{n.time}</span>
            </div>
            <button
              onClick={(event) => {
                event.stopPropagation()
                onDismiss(n.id)
              }}
              className="absolute top-3 right-3 text-gray-300 hover:text-gray-500 transition-colors p-0.5"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
      <div className="py-2.5 text-center border-t border-gray-100">
        <span className="text-xs text-gray-400">{notifications.length} notifications</span>
      </div>
    </div>
  )
}

