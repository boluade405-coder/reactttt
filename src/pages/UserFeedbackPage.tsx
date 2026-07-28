import React, { useState, useEffect, useMemo } from 'react'
import { useLoading } from '../hooks/useLoading'
import { FEEDBACK_ITEMS } from '../constants/data'
import { SkeletonKPI, SkeletonBlock, SkeletonRow } from '../components/features/SkeletonCard'
import IAChatInput from '../components/ui/IAChatInput'
import type { FeedbackItem } from '../types'

type CategoryFilter = 'All Categories' | FeedbackItem['category']
const CATEGORIES: CategoryFilter[] = ['All Categories', 'Data Quality', 'Access Request', 'System Issue', 'Recommendation', 'Other']

function StatusBadge({ status }: { status: FeedbackItem['status'] }) {
  if (status === 'Open') return (
    <span className="badge-open">
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      Open
    </span>
  )
  if (status === 'Pending') return (
    <span className="badge-pending">
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      Pending
    </span>
  )
  return (
    <span className="badge-resolved">
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      Resolved
    </span>
  )
}

interface SubmitModalProps {
  onClose: () => void
  onSubmit: (item: Omit<FeedbackItem, 'id' | 'date'>) => void
}

function SubmitModal({ onClose, onSubmit }: SubmitModalProps) {
  const [form, setForm] = useState({ author: '', email: '', category: 'Data Quality' as FeedbackItem['category'], status: 'Open' as FeedbackItem['status'], message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
    setSubmitted(true)
    setTimeout(onClose, 1500)
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-[slideDown_0.25s_ease]"
        onClick={e => e.stopPropagation()}
      >
        {submitted ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <p className="text-lg font-semibold text-gray-900">Feedback Submitted!</p>
            <p className="text-sm text-gray-500 mt-1">Your feedback has been recorded.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-gray-900">Submit Feedback</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">Full Name *</label>
                  <input required value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#8B1A1A] focus:ring-1 focus:ring-[#8B1A1A]/20 transition-all" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">Email *</label>
                  <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#8B1A1A] focus:ring-1 focus:ring-[#8B1A1A]/20 transition-all" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Category *</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as FeedbackItem['category'] }))}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-[#8B1A1A] transition-all">
                  {(['Data Quality', 'Access Request', 'System Issue', 'Recommendation', 'Other'] as FeedbackItem['category'][]).map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Message *</label>
                <textarea required rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Describe the issue, request, or recommendation..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:border-[#8B1A1A] focus:ring-1 focus:ring-[#8B1A1A]/20 transition-all"/>
              </div>
              <button type="submit" className="btn-brand w-full justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                Submit Feedback
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default function UserFeedbackPage() {
  const loading = useLoading(750)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('All Categories')
  const [catDropOpen, setCatDropOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [items, setItems] = useState(FEEDBACK_ITEMS)

  useEffect(() => {
    if (!loading) {
      const t = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(t)
    }
  }, [loading])

  const counts = useMemo(() => ({
    open: items.filter(i => i.status === 'Open').length,
    pending: items.filter(i => i.status === 'Pending').length,
    resolved: items.filter(i => i.status === 'Resolved').length,
  }), [items])

  const filtered = useMemo(() => items.filter(item => {
    const matchSearch = !search ||
      item.author.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All Categories' || item.category === category
    return matchSearch && matchCat
  }), [items, search, category])

  const handleSubmit = (data: Omit<FeedbackItem, 'id' | 'date'>) => {
    const newItem: FeedbackItem = {
      ...data,
      id: `F${String(items.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
    }
    setItems(prev => [newItem, ...prev])
  }

  if (loading) {
    return (
      <div className="space-y-5">
        <SkeletonBlock className="h-12 w-64" />
        <div className="grid grid-cols-3 gap-4">
          {[1,2,3].map(i => <SkeletonKPI key={i} />)}
        </div>
        <SkeletonBlock className="h-12" />
        {[1,2,3].map(i => <SkeletonRow key={i} />)}
      </div>
    )
  }

  return (
    <div className={`space-y-5 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
      {showModal && <SubmitModal onClose={() => setShowModal(false)} onSubmit={handleSubmit} />}

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">User Feedback</h1>
          <p className="text-sm text-gray-500 mt-0.5">Share issues, recommendations, access concerns, or data quality problems</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-brand flex-shrink-0">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          Submit Feedback
        </button>
      </div>

      {/* Status KPI Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'OPEN', value: counts.open, iconBg: 'bg-red-100', iconColor: 'text-[#8B1A1A]', icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> },
          { label: 'PENDING', value: counts.pending, iconBg: 'bg-amber-100', iconColor: 'text-amber-500', icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
          { label: 'RESOLVED', value: counts.resolved, iconBg: 'bg-green-100', iconColor: 'text-green-600', icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> },
        ].map((k, idx) => (
          <div key={k.label} className="nrs-card p-5 flex items-center gap-4" style={{ transitionDelay: `${idx * 60}ms` }}>
            <div className={`w-12 h-12 rounded-xl ${k.iconBg} ${k.iconColor} flex items-center justify-center flex-shrink-0`}>
              {k.icon}
            </div>
            <div>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">{k.label}</p>
              <p className="text-3xl font-semibold text-gray-900 leading-none mt-1">{k.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="nrs-card px-4 py-3 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <IAChatInput
            value={search}
            onChange={e => setSearch((e.target as HTMLInputElement).value)}
            placeholder="Search feedback..."
            inputClassName="w-full pl-9 pr-3 py-2 text-sm bg-transparent focus:outline-none text-gray-700"
          />
        </div>
        <div className="h-4 w-px bg-gray-200"/>
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setCatDropOpen(o => !o)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            {category}
            <svg className={`w-3.5 h-3.5 text-gray-400 transition-transform ${catDropOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          {catDropOpen && (
            <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1.5 min-w-[180px] animate-[slideDown_0.2s_ease]">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => { setCategory(c); setCatDropOpen(false) }}
                  className={`w-full px-4 py-2 text-sm text-left transition-colors hover:bg-gray-50 ${category === c ? 'text-[#8B1A1A] font-semibold' : 'text-gray-700'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
        <span className="text-xs text-gray-400 flex-shrink-0">{filtered.length} items</span>
      </div>

      {/* Feedback Items */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="nrs-card p-10 text-center text-gray-400 text-sm">No feedback items match your search.</div>
        ) : filtered.map((item, idx) => (
          <div
            key={item.id}
            className="nrs-card p-5 transition-all duration-300"
            style={{ transitionDelay: `${idx * 50}ms`, opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(8px)' }}
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#8B1A1A] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                  {item.author[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{item.author}</p>
                  <p className="text-xs text-gray-400">{item.email}</p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="badge-category">{item.category}</span>
                    <StatusBadge status={item.status} />
                  </div>
                </div>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">{item.date}</span>
            </div>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed pl-13 ml-13" style={{ marginLeft: '52px' }}>
              {item.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

