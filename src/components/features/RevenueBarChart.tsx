import React, { useState } from 'react'
import type { TaxType } from '../../types'

interface Props {
  data: TaxType[]
  selectedTaxType?: string
  onSelectTaxType?: (name: string) => void
}

export default function RevenueBarChart({ data, selectedTaxType, onSelectTaxType }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)
  const maxVal = Math.max(...data.flatMap(d => [d.currentYear, d.previousYear]))

  return (
    <div className="space-y-3">
      {data.map(item => {
        const curW = (item.currentYear / maxVal) * 100
        const prevW = (item.previousYear / maxVal) * 100
        const isHovered = hovered === item.name
        const isSelected = selectedTaxType === item.name
        return (
          <button
            key={item.name}
            type="button"
            onClick={() => onSelectTaxType?.(item.name)}
            onMouseEnter={() => setHovered(item.name)}
            onMouseLeave={() => setHovered(null)}
            className={`w-full flex items-center gap-3 transition-all duration-200 text-left ${isSelected ? 'bg-slate-100 shadow-sm' : 'bg-transparent hover:bg-red-50 hover:border-[#8B1A1A]'} ${isHovered ? 'opacity-100' : 'opacity-95'} rounded-2xl px-2 py-2`}
          >
            <span className={`${isSelected ? 'text-sm font-bold text-[#8B1A1A]' : 'text-xs font-semibold text-gray-600'} w-28 text-right flex-shrink-0`}>{item.name}</span>
            <div className="flex-1 space-y-1">
              {/* Current Year */}
              <div className={`${isSelected ? 'h-5' : 'h-4'} bg-gray-100 rounded-full overflow-hidden`}> 
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out relative ${isSelected ? 'shadow-md' : ''}`}
                  style={{ width: `${curW}%`, background: isHovered ? '#b91c1c' : (isSelected ? (item.color || '#7f1d1d') : '#8B1A1A') }}
                >
                  {isHovered && (
                    <span className="absolute right-1 top-0 bottom-0 flex items-center text-[9px] font-semibold text-white">
                      {item.currentYear.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              {/* Previous Year */}
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${prevW}%`, background: '#9ca3af' }}
                />
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

