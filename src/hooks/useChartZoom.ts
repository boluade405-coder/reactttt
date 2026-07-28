import { useState, useRef, useCallback, useEffect } from 'react'

export interface ZoomState {
  scale: number
  panX: number
  panY: number
}

export interface UseChartZoomOptions {
  minZoom?: number
  maxZoom?: number
  zoomSpeed?: number
  enableMomentum?: boolean
}

export interface UseChartZoomReturn {
  zoomState: ZoomState
  containerRef: React.RefObject<HTMLDivElement | null>
  handleWheel: (e: React.WheelEvent) => void
  handlePointerDown: (e: React.PointerEvent) => void
  handlePointerMove: (e: React.PointerEvent) => void
  handlePointerUp: (e: React.PointerEvent) => void
  handleTouchStart: (e: React.TouchEvent) => void
  handleTouchMove: (e: React.TouchEvent) => void
  handleTouchEnd: (e: React.TouchEvent) => void
  isPanning: boolean
  zoomActive: boolean
  atMinZoom: boolean
  atMaxZoom: boolean
  zoomIn: () => void
  zoomOut: () => void
  resetZoom: () => void
  flashZoomActive: () => void
}

export function useChartZoom({
  minZoom = 0.5,
  maxZoom = 5,
  zoomSpeed = 0.1,
  enableMomentum = true,
}: UseChartZoomOptions = {}): UseChartZoomReturn {
  const [zoomState, setZoomState] = useState<ZoomState>({
    scale: 1,
    panX: 0,
    panY: 0,
  })
  const [isPanning, setIsPanning] = useState(false)
  const [zoomActive, setZoomActive] = useState(false)
  const zoomTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  
  const containerRef = useRef<HTMLDivElement | null>(null)
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null)
  const velocityRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const lastMoveRef = useRef<{ x: number; y: number; time: number } | null>(null)
  const momentumRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null)
  
  const flashZoomActive = useCallback(() => {
    setZoomActive(true)
    if (zoomTimerRef.current) clearTimeout(zoomTimerRef.current)
    zoomTimerRef.current = setTimeout(() => setZoomActive(false), 600)
  }, [])

  const clampZoom = useCallback((scale: number) => {
    return Math.max(minZoom, Math.min(maxZoom, Number(scale.toFixed(3))))
  }, [minZoom, maxZoom])

  const clampPan = useCallback((panX: number, panY: number, scale: number) => {
    const maxPan = (scale - 1) * 200
    return {
      panX: Math.max(-maxPan, Math.min(maxPan, panX)),
      panY: Math.max(-maxPan, Math.min(maxPan, panY)),
    }
  }, [])

  const zoomAtPoint = useCallback((nextScale: number, focalPointX: number, focalPointY: number) => {
    const clampedScale = clampZoom(nextScale)
    const scaleDelta = zoomState.scale - clampedScale
    
    setZoomState(prev => {
      const { panX, panY } = clampPan(
        prev.panX + scaleDelta * (focalPointX - 200),
        prev.panY + scaleDelta * (focalPointY - 200),
        clampedScale
      )
      return { scale: clampedScale, panX, panY }
    })
  }, [zoomState.scale, clampZoom, clampPan])

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    
    const focalPointX = e.clientX - rect.left
    const focalPointY = e.clientY - rect.top
    
    const direction = e.deltaY > 0 ? (1 + zoomSpeed) : (1 - zoomSpeed)
    zoomAtPoint(zoomState.scale * direction, focalPointX, focalPointY)
    flashZoomActive()
  }, [zoomState.scale, zoomSpeed, zoomAtPoint, flashZoomActive])

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0) return
    e.preventDefault()
    
    containerRef.current?.setPointerCapture(e.pointerId)
    setIsPanning(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: zoomState.panX,
      panY: zoomState.panY,
    }
    lastMoveRef.current = { x: e.clientX, y: e.clientY, time: Date.now() }
    velocityRef.current = { x: 0, y: 0 }
  }, [zoomState.panX, zoomState.panY])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isPanning || !dragStartRef.current) return
    e.preventDefault()
    
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    
    const now = Date.now()
    if (lastMoveRef.current) {
      const dt = now - lastMoveRef.current.time
      if (dt > 0) {
        velocityRef.current = {
          x: (e.clientX - lastMoveRef.current.x) / dt,
          y: (e.clientY - lastMoveRef.current.y) / dt,
        }
      }
    }
    lastMoveRef.current = { x: e.clientX, y: e.clientY, time: now }
    
    setZoomState(prev => ({
      ...prev,
      panX: dragStartRef.current!.panX + dx,
      panY: dragStartRef.current!.panY + dy,
    }))
  }, [isPanning])

  const applyMomentum = useCallback(() => {
    if (!enableMomentum || !isPanning) return
    
    const friction = 0.95
    const threshold = 0.1
    
    if (Math.abs(velocityRef.current.x) < threshold && Math.abs(velocityRef.current.y) < threshold) {
      momentumRef.current = null
      return
    }
    
    setZoomState(prev => {
      const newPanX = prev.panX + velocityRef.current.x * 16
      const newPanY = prev.panY + velocityRef.current.y * 16
      const { panX, panY } = clampPan(newPanX, newPanY, prev.scale)
      return { ...prev, panX, panY }
    })
    
    velocityRef.current.x *= friction
    velocityRef.current.y *= friction
    momentumRef.current = requestAnimationFrame(applyMomentum)
  }, [enableMomentum, isPanning, clampPan])

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (containerRef.current?.hasPointerCapture(e.pointerId)) {
      containerRef.current.releasePointerCapture(e.pointerId)
    }
    
    setIsPanning(false)
    dragStartRef.current = null
    
    if (enableMomentum && (Math.abs(velocityRef.current.x) > 0.1 || Math.abs(velocityRef.current.y) > 0.1)) {
      momentumRef.current = requestAnimationFrame(applyMomentum)
    }
  }, [enableMomentum, applyMomentum])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      dragStartRef.current = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
        panX: zoomState.panX,
        panY: zoomState.panY,
      }
      ;(dragStartRef.current as any).pinchDist = dist
      ;(dragStartRef.current as any).pinchScale = zoomState.scale
    }
  }, [zoomState.panX, zoomState.panY, zoomState.scale])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2 && dragStartRef.current) {
      e.preventDefault()
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      const prevDist = (dragStartRef.current as any).pinchDist || dist
      
      if (prevDist > 0) {
        const scale = (dragStartRef.current as any).pinchScale * (dist / prevDist)
        const clampedScale = clampZoom(scale)
        const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2
        const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2
        const rect = containerRef.current?.getBoundingClientRect()
        if (rect) {
          const focalX = centerX - rect.left
          const focalY = centerY - rect.top
          zoomAtPoint(clampedScale, focalX, focalY)
        }
        flashZoomActive()
      }
    }
  }, [clampZoom, zoomAtPoint, flashZoomActive])

  const handleTouchEnd = useCallback(() => {
    dragStartRef.current = null
  }, [])

  const zoomIn = useCallback(() => {
    zoomAtPoint(zoomState.scale * (1 + zoomSpeed), 200, 200)
    flashZoomActive()
  }, [zoomState.scale, zoomSpeed, zoomAtPoint, flashZoomActive])

  const zoomOut = useCallback(() => {
    zoomAtPoint(zoomState.scale * (1 - zoomSpeed), 200, 200)
    flashZoomActive()
  }, [zoomState.scale, zoomSpeed, zoomAtPoint, flashZoomActive])

  const resetZoom = useCallback(() => {
    setZoomState({ scale: 1, panX: 0, panY: 0 })
    flashZoomActive()
  }, [flashZoomActive])

  useEffect(() => {
    return () => {
      if (zoomTimerRef.current) clearTimeout(zoomTimerRef.current)
      if (momentumRef.current) cancelAnimationFrame(momentumRef.current)
    }
  }, [])

  const atMinZoom = zoomState.scale <= minZoom
  const atMaxZoom = zoomState.scale >= maxZoom

  return {
    zoomState,
    containerRef,
    handleWheel,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    isPanning,
    zoomActive,
    atMinZoom,
    atMaxZoom,
    zoomIn,
    zoomOut,
    resetZoom,
    flashZoomActive,
  }
}