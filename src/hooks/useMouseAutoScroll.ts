import { useEffect, useRef } from 'react'

interface MouseAutoScrollConfig {
  speed?: number
  activationButton?: 'middle' | 'left'
}

export function useMouseAutoScroll(config: MouseAutoScrollConfig = {}) {
  const { speed = 3, activationButton = 'middle' } = config
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isScrollingRef = useRef(false)
  const startYRef = useRef(0)

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current
    if (!scrollContainer) return

    const handleMouseDown = (e: MouseEvent) => {
      const isMiddleClick = activationButton === 'middle' && e.button === 1
      const isLeftClick = activationButton === 'left' && e.button === 0

      if (isMiddleClick || isLeftClick) {
        e.preventDefault()
        isScrollingRef.current = true
        startYRef.current = e.clientY
        document.body.style.cursor = 'grabbing'
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isScrollingRef.current) return

      const deltaY = e.clientY - startYRef.current
      scrollContainer.scrollTop -= deltaY * speed * 0.1
      startYRef.current = e.clientY
    }

    const handleMouseUp = () => {
      if (isScrollingRef.current) {
        isScrollingRef.current = false
        document.body.style.cursor = 'auto'
      }
    }

    const handleWheel = (e: WheelEvent) => {
      if (isScrollingRef.current) {
        e.preventDefault()
      }
    }

    scrollContainer.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    scrollContainer.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      scrollContainer.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      scrollContainer.removeEventListener('wheel', handleWheel)
    }
  }, [speed, activationButton])

  return scrollContainerRef
}
