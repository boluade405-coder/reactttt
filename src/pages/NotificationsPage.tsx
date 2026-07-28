import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BellRing, CheckCheck, CircleAlert, Clock3, Filter, Info, Search, Sparkles, XCircle } from 'lucide-react'
import { NOTIFICATIONS } from '../constants/data'
import IAChatInput from '../components/ui/IAChatInput'
import type { Notification } from '../types'

const FILTERS = ['all', 'unread', 'urgent'] as const

type FilterValue = (typeof FILTERS)[number]

function getIcon(type: Notification['type']) {
  if (type === 'warning') {
    return <CircleAlert className="h-5 w-5 text-amber-600" />
  }
  if (type === 'info') {
    return <Info className="h-5 w-5 text-blue-600" />
  }
  if (type === 'success') {
    return <Sparkles className="h-5 w-5 text-emerald-600" />
  }
  return <XCircle className="h-5 w-5 text-rose-600" />
}

function getTone(type: Notification['type']) {
  if (type === 'warning') return 'bg-amber-100 text-amber-700'
  if (type === 'info') return 'bg-blue-100 text-blue-700'
  if (type === 'success') return 'bg-emerald-100 text-emerald-700'
  return 'bg-rose-100 text-rose-700'
}

export default function NotificationsPage() {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS)
  const [filter, setFilter] = useState<FilterValue>('all')
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesQuery = `${item.title} ${item.message}`.toLowerCase().includes(query.trim().toLowerCase())
      const matchesFilter = filter === 'all'
        ? true
        : filter === 'unread'
          ? !item.read
          : !item.read && (item.type === 'warning' || item.type === 'error')

      return matchesQuery && matchesFilter
    })
  }, [notifications, filter, query])

  useEffect(() => {
    setIsSearching(true)
    const timer = window.setTimeout(() => setIsSearching(false), 350)
    return () => window.clearTimeout(timer)
  }, [query, filter])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsInitialLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [])

  const unreadCount = notifications.filter((item) => !item.read).length
  const urgentCount = notifications.filter((item) => !item.read && (item.type === 'warning' || item.type === 'error')).length

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((item) => item.id === id ? { ...item, read: !item.read } : item))
  }

  const openNotification = (item: Notification) => {
    if (item.route) {
      navigate(item.route)
    }
  }

  const showLoading = isInitialLoading || isSearching

  return (
    <div className="space-y-6 animate-fade-up">
      <section className="revenue-hero-card p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
           
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white">Stay ahead of tax operations</h1>
              <p className="mt-2 max-w-xl text-sm sm:text-base text-red-50/80">
                Review incidents, compliance alerts, and status updates in one focused workspace.
              </p>
            </div>
          </div>
          <button
            onClick={markAllRead}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/25"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read
          </button>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="nrs-card p-4">
          <p className="text-sm font-medium text-gray-500">Total alerts</p>
          <div className="mt-2 flex items-end justify-between">
            <span className="text-2xl font-semibold text-gray-900">{notifications.length}</span>
            <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#8B1A1A]">Live feed</span>
          </div>
        </div>
        <div className="nrs-card p-4">
          <p className="text-sm font-medium text-gray-500">Unread</p>
          <div className="mt-2 flex items-end justify-between">
            <span className="text-2xl font-semibold text-gray-900">{unreadCount}</span>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Needs action</span>
          </div>
        </div>
        <div className="nrs-card p-4">
          <p className="text-sm font-medium text-gray-500">Urgent</p>
          <div className="mt-2 flex items-end justify-between">
            <span className="text-2xl font-semibold text-gray-900">{urgentCount}</span>
            <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">High priority</span>
          </div>
        </div>
      </div>

      <div className="nrs-card p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <IAChatInput
              value={query}
              onChange={(event) => setQuery((event.target as HTMLInputElement).value)}
              placeholder="Search notifications"
              inputClassName="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-3 text-sm text-gray-700 outline-none transition focus:border-[#8B1A1A] focus:bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-2 py-1.5 text-gray-500">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filter</span>
            </div>
            {FILTERS.map((item) => {
              const active = filter === item
              return (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize transition ${active ? 'bg-[#8B1A1A] text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <AnimatePresence mode="popLayout">
            {showLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-full bg-gray-200" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-32 rounded bg-gray-200" />
                      <div className="h-3 w-full rounded bg-gray-200" />
                      <div className="h-3 w-3/4 rounded bg-gray-200" />
                    </div>
                  </div>
                </div>
              ))
            ) : filteredNotifications.length > 0 ? filteredNotifications.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                onClick={() => openNotification(item)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${item.read ? 'border-gray-200 bg-white' : 'border-[#8B1A1A]/15 bg-[#fff8f8]'}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-1 gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${getTone(item.type)}`}>
                      {getIcon(item.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                        {!item.read && <span className="h-2.5 w-2.5 rounded-full bg-[#8B1A1A]" />}
                      </div>
                      <p className="mt-1 text-sm leading-6 text-gray-600">{item.message}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-500">
                          <Clock3 className="h-3.5 w-3.5" />
                          {item.time}
                        </span>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-medium ${getTone(item.type)}`}>
                          {item.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <button
                      onClick={(event) => {
                        event.stopPropagation()
                        toggleRead(item.id)
                      }}
                      className="rounded-full border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:border-[#8B1A1A] hover:text-[#8B1A1A]"
                    >
                      {item.read ? 'Mark unread' : 'Mark read'}
                    </button>
                    <button
                      onClick={(event) => {
                        event.stopPropagation()
                        dismissNotification(item.id)
                      }}
                      className="rounded-full border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500 transition hover:border-rose-200 hover:text-rose-600"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </motion.article>
            )) : (
              <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-10 text-center text-sm text-gray-500">
                No notifications match your current filter.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
