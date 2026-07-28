import React from 'react'

type Props = {
  children: React.ReactNode
}

export default function SmallCarousel({ children }: Props) {
  const items = React.Children.toArray(children)
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    if (index > items.length - 1) setIndex(items.length - 1)
  }, [items.length, index])

  const prev = () => setIndex(i => Math.max(0, i - 1))
  const next = () => setIndex(i => Math.min(items.length - 1, i + 1))

  return (
    <div className="relative w-full">
      <div className="overflow-hidden w-full">
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((child, i) => (
            <div key={i} className="w-full flex-shrink-0">
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* controls */}
      <button
        type="button"
        aria-label="Previous"
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1 shadow-md"
        style={{ display: index === 0 ? 'none' : 'block' }}
      >
        <svg className="w-4 h-4 text-[#8B1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"></path></svg>
      </button>

      <button
        type="button"
        aria-label="Next"
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1 shadow-md"
        style={{ display: index === items.length - 1 ? 'none' : 'block' }}
      >
        <svg className="w-4 h-4 text-[#8B1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"></path></svg>
      </button>

      {/* dots */}
      <div className="flex items-center justify-center gap-2 mt-3">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full ${i === index ? 'bg-[#8B1A1A]' : 'bg-gray-300'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
