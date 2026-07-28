import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { TAX_OFFICES } from "../../constants/data";

const BRAND = "#8B1A1A";

const NIGERIA_STATES_DATA = TAX_OFFICES.map((office) => ({
  state: office.state.replace(" State", ""),
  change: office.ytdGrowth,
}));

export default function StateGrowthRankings() {
  const fastestGrowing = useMemo(() =>
    [...NIGERIA_STATES_DATA].sort((a, b) => b.change - a.change).slice(0, 8),
    []
  );

  const needingAttention = useMemo(() =>
    [...NIGERIA_STATES_DATA].sort((a, b) => a.change - b.change).slice(0, 8),
    []
  );

  const maxFastGrowth = useMemo(() => Math.max(...fastestGrowing.map(s => s.change), 1), [fastestGrowing]);
  const maxAttentionAbs = useMemo(() => Math.max(...needingAttention.map(s => Math.abs(s.change)), 1), [needingAttention]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Fastest Growing States */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <h3 className="text-gray-900 text-sm font-semibold mb-1">Fastest Growing States</h3>
        <p className="text-gray-400 text-xs mb-4">Top 8 by MoM revenue growth %</p>
        <div className="space-y-2.5">
          {fastestGrowing.map((s, i) => (
            <div key={s.state} className="flex items-center gap-3">
              <span className="text-gray-400 text-xs w-4">{i + 1}</span>
              <span className="text-gray-500 text-xs w-24 truncate">{s.state}</span>
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all"
                  style={{ width: `${(s.change / maxFastGrowth) * 100}%` }}
                />
              </div>
              <span className="text-green-600 text-xs font-medium w-12 text-right">+{s.change}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* States Needing Attention */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <h3 className="text-gray-900 text-sm font-semibold mb-1">States Needing Attention</h3>
        <p className="text-gray-400 text-xs mb-4">Lowest growth / declining offices</p>
        <div className="space-y-2.5">
          {needingAttention.map((s, i) => {
            const isNeg = s.change < 0;
            return (
              <div key={s.state} className="flex items-center gap-3">
                <span className="text-gray-400 text-xs w-4">{i + 1}</span>
                <span className="text-gray-500 text-xs w-24 truncate">{s.state}</span>
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all", isNeg ? "bg-[#8B1A1A]" : "bg-gray-400")}
                    style={{ width: `${(Math.abs(s.change) / maxAttentionAbs) * 100}%` }}
                  />
                </div>
                <span className={cn("text-xs font-medium w-12 text-right", isNeg ? "text-[#8B1A1A]" : "text-gray-500")}>
                  {isNeg ? "" : "+"}{s.change}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}