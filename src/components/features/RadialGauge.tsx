import { useState } from "react";
import { ZONE_DATA } from "../../constants/nigeriaData";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Wallet, ArrowRight, X } from "lucide-react";
import Modal from "../../pages/Modal";

const getOffsetClass = (zone: string) => {
  if (zone === "South South" || zone === "North West") return "translate-x-[-110px]";
  if (zone === "North Central") return "translate-x-[20px]";
  return "";
};

const CustomTooltip = ({ active, payload, coordinate }: any) => {
  if (active && payload?.length) {
    const zone = payload[0].name;
    const offsetClass = getOffsetClass(zone);
    return (
      <div className={`bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs shadow-xl ${offsetClass}`}>
        <p className="text-[#888] mb-1">{zone}</p>
        <p className="text-[#8B1A1A] font-semibold">₦{(payload[0].value / 1_000_000).toFixed(1)}M</p>
      </div>
    );
  }
  return null;
};

const ZONE_SHORT_NAMES: Record<string, string> = {
  "North West": "NW",
  "North Central": "NC",
  "South West": "SW",
  "South East": "SE",
  "South South": "SS",
  "North East": "NE",
};

const barChartData = ZONE_DATA.map(z => ({
  name: ZONE_SHORT_NAMES[z.zone] || z.zone.split(" ")[0],
  fullName: z.zone,
  value: z.value / 1_000_000,
}));

export default function RadialGauge() {
  const [modalOpen, setModalOpen] = useState(false);
  const total = ZONE_DATA.reduce((s, d) => s + d.value, 0);

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-gray-300 transition-all duration-200 shadow-sm">
        <div className="relative flex items-center justify-center" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={ZONE_DATA}
                cx="50%"
                cy="50%"
                innerRadius={68}
                outerRadius={88}
                dataKey="value"
                nameKey="zone"
                startAngle={90}
                endAngle={-270}
                strokeWidth={0}
                paddingAngle={2}
              >
                {ZONE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-1">
              <Wallet className="w-4 h-4 text-[#8B1A1A]" />
            </div>
          </div>
        </div>

        <div className="text-center -mt-2">
          <p className="text-gray-400 text-xs">Total Revenue</p>
          <p className="text-gray-900 text-2xl font-bold mt-0.5">
            ₦{(total / 1_000_000_000).toFixed(2)}B
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mt-3 text-xs text-gray-400">
          {ZONE_DATA.slice(0, 3).map((z) => (
            <span key={z.zone} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: z.color }} />
              {ZONE_SHORT_NAMES[z.zone] || z.zone.split(" ")[0]}
            </span>
          ))}
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl py-2.5 text-gray-800 text-sm font-medium transition-all duration-150 hover:border-gray-300 active:scale-[0.98]"
        >
          View Detail <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <Modal open={modalOpen} onOpenChange={setModalOpen}>
        <div className="flex flex-col max-h-[85vh] p-6">
          {/* Sticky Header */}
          <div className="flex items-center justify-between flex-shrink-0 pb-3 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Revenue Breakdown by Zone</h2>
              <p className="text-sm text-gray-500">Geopolitical zone revenue distribution</p>
            </div>
            <button
              onClick={() => setModalOpen(false)}
              className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Middle Content */}
          <div data-lenis-prevent className="flex-1 overflow-y-auto min-h-0 space-y-4 py-4">
            <div>
              <h3 className="text-gray-500 text-xs mb-3 font-medium">Zone Revenue Comparison (₦M)</h3>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData} margin={{ left: -10, right: 10 }}>
                    <CartesianGrid strokeDasharray="4 4" stroke="#f0f0f0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 11 }}
                      labelStyle={{ color: "#888" }}
                      itemStyle={{ color: "#8B1A1A" }}
                      formatter={(v: any) => [`₦${v}M`, "Revenue"]}
                      labelFormatter={(label: string) => {
                        const item = barChartData.find(d => d.name === label);
                        return item ? item.fullName : label;
                      }}
                    />
                    <Bar dataKey="value" fill="#8B1A1A" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {ZONE_DATA.map((z) => {
                const pct = Math.round((z.value / total) * 100);
                return (
                  <div key={z.zone} className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: z.color }} />
                      <span className="text-gray-500 text-xs">{z.zone}</span>
                    </div>
                    <p className="text-gray-900 text-xl font-bold">₦{(z.value / 1_000_000).toFixed(0)}M</p>
                    <div className="w-full h-1.5 bg-gray-200 rounded-full mt-2 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: z.color }} />
                    </div>
                    <p className="text-gray-400 text-[10px] mt-1">{pct}% of total revenue</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="flex-shrink-0 bg-gray-50 border border-gray-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-gray-400 text-xs">Total National Revenue</span>
              <span className="text-gray-900 font-bold">₦{(total / 1_000_000_000).toFixed(2)}B</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-xs">Best Performing Zone</span>
              <span className="text-green-600 font-medium text-xs">South West — ₦{(3_354_998_000 / 1_000_000).toFixed(0)}M</span>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}