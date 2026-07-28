import React, { useRef, useState } from 'react'

interface SwipeAction {
  label: string
  icon: React.ReactNode
  color: string
  onClick: () => void
}

interface Props {
  children: React.ReactNode
  leftActions?: SwipeAction[]
  rightActions?: SwipeAction[]
  className?: string
}

export default function SwipeCard({ children, leftActions = [], rightActions = [], className = '' }: Props) {
  const [offsetX, setOffsetX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const startX = useRef(0)
  const currentX = useRef(0)
  const THRESHOLD = 60

  const handlePointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX
    currentX.current = offsetX
    setIsDragging(true)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    const dx = e.clientX - startX.current
    const newOffset = Math.max(-120, Math.min(120, currentX.current + dx))
    setOffsetX(newOffset)
  }

  const handlePointerUp = () => {
    setIsDragging(false)
    if (Math.abs(offsetX) < THRESHOLD) {
      setOffsetX(0)
    } else {
      setOffsetX(offsetX > 0 ? 100 : -100)
    }
  }

  return (
    <div className={`swipe-card-wrapper relative ${className}`}>
      {/* Right reveal (swipe left) */}
      {offsetX < -10 && rightActions.length > 0 && (
        <div className="absolute inset-y-0 right-0 flex items-center gap-1 px-3 bg-gradient-to-l from-red-500 via-orange-400 to-blue-500 rounded-xl" style={{ width: Math.abs(offsetX) + 'px' }}>
          {rightActions.slice(0, 3).map((a, i) => (
            <button key={i} onClick={() => { a.onClick(); setOffsetX(0) }} className="flex flex-col items-center gap-0.5 text-white flex-1" title={a.label}>
              {a.icon}
              <span className="text-[9px] font-medium">{a.label}</span>
            </button>
          ))}
        </div>
      )}
      {/* Left reveal (swipe right) */}
      {offsetX > 10 && leftActions.length > 0 && (
        <div className="absolute inset-y-0 left-0 flex items-center gap-1 px-3 bg-gradient-to-r from-green-500 via-purple-500 to-amber-400 rounded-xl" style={{ width: offsetX + 'px' }}>
          {leftActions.slice(0, 3).map((a, i) => (
            <button key={i} onClick={() => { a.onClick(); setOffsetX(0) }} className="flex flex-col items-center gap-0.5 text-white flex-1" title={a.label}>
              {a.icon}
              <span className="text-[9px] font-medium">{a.label}</span>
            </button>
          ))}
        </div>
      )}
      {/* Main card */}
      <div
        className="swipe-card-inner bg-white rounded-xl cursor-grab active:cursor-grabbing select-none"
        style={{ transform: `translateX(${offsetX}px)`, transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.4,0,0.2,1)' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {children}
      </div>
    </div>
  )
}

