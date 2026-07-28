import React from 'react'
import { useNavigate } from 'react-router-dom'
import NigeriaHeatMap from '../components/features/NigeriaHeatMap'
import { TAX_OFFICES } from '../constants/data'

export default function FullscreenMapPage(): JSX.Element {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full bg-[#eef0f4] py-4 lg:py-6">
      <style>{`.fullscreen-map-wrapper svg{width:100% !important; height:100% !important}`}</style>

      <div className="mx-auto flex h-[calc(100vh-2rem)] max-w-full flex-col overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-xl lg:h-[calc(100vh-3rem)] lg:flex-row">
        <div className="flex-1 min-w-0 overflow-hidden p-4 lg:p-6 fullscreen-map-wrapper">
          <NigeriaHeatMap showLocalFullscreenButton={false} disableNavigation />
        </div>

        <aside className="w-full border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 flex flex-col lg:w-80 lg:flex-shrink-0 lg:border-l lg:border-t-0 lg:border-t-0">
          <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex-shrink-0">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-slate-400">ETO Offices</h3>
            <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5">{TAX_OFFICES.length} offices across Nigeria</p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-700" style={{ minHeight: 0 }}>
            {TAX_OFFICES.sort((a, b) => b.achievedPercent - a.achievedPercent).map((office, idx) => (
              <button
                key={office.id}
                onClick={() => navigate(`/office/${office.id}`)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left group hover:bg-white dark:hover:bg-slate-700/60 transition-colors"
              >
                <span className="text-[10px] font-semibold text-gray-300 dark:text-slate-500 w-4 text-center flex-shrink-0">{idx + 1}</span>
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: office.achievedPercent >= 60 ? '#16a34a' : office.achievedPercent >= 40 ? '#f59e0b' : '#8B1A1A' }}
                >
                  {office.shortName}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 dark:text-slate-200 truncate">{office.fullName}</p>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500">₦{office.collected.toLocaleString()}</p>
                </div>
                <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                  <span className="text-[11px] font-bold">{office.achievedPercent}%</span>
                  <div className="w-10 h-1.5 bg-gray-100 dark:bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${office.achievedPercent}%`, backgroundColor: office.achievedPercent >= 60 ? '#16a34a' : office.achievedPercent >= 40 ? '#f59e0b' : '#8B1A1A' }} />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="px-4 py-2 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex-shrink-0">
            <p className="text-[10px] text-gray-400 dark:text-slate-500 text-center">Sorted by achievement</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
