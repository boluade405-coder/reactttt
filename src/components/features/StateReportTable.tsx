import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  TrendingUp, TrendingDown, Search, Filter, FileText, CheckCircle2,
  AlertCircle, Clock, X, ChevronDown
} from "lucide-react";
import { TAX_OFFICES } from "../../constants/data";
import { useLoading } from "../../hooks/useLoading";
import { useMouseAutoScroll } from "../../hooks/useMouseAutoScroll";

const ZONE_OPTS = ["All Zones", "North West", "North East", "North Central", "South West", "South East", "South South"];
const STATUS_OPTS = ["All", "Active", "At Risk", "Under Review"];

const ZONE_MAP: Record<string, string> = {
  "Sokoto State": "North West", "Kebbi State": "North West", "Zamfara State": "North West",
  "Katsina State": "North West", "Kano State": "North West", "Jigawa State": "North West",
  "Kaduna State": "North West",
  "Borno State": "North East", "Yobe State": "North East", "Adamawa State": "North East",
  "Bauchi State": "North East", "Gombe State": "North East", "Taraba State": "North East",
  "Abuja State": "North Central", "Niger State": "North Central", "Kwara State": "North Central",
  "Kogi State": "North Central", "Plateau State": "North Central", "Nasarawa State": "North Central",
  "Benue State": "North Central",
  "Lagos State": "South West", "Ogun State": "South West", "Oyo State": "South West",
  "Osun State": "South West", "Ondo State": "South West", "Ekiti State": "South West",
  "Rivers State": "South South", "Delta State": "South South", "Bayelsa State": "South South",
  "Akwa Ibom State": "South South", "Cross River State": "South South", "Edo State": "South South",
  "Abia State": "South East", "Anambra State": "South East", "Ebonyi State": "South East",
  "Enugu State": "South East", "Imo State": "South East",
};

function getStatus(change: number): string {
  if (change >= 10) return "Active";
  if (change >= 0) return "Under Review";
  return "At Risk";
}

const STATUS_STYLES: Record<string, string> = {
  "Active": "bg-green-50 text-green-600 border border-green-400",
  "Under Review": "bg-yellow-50 text-yellow-600 border border-yellow-400",
  "At Risk": "bg-red-50 text-red-500 border border-red-400",
};

const STATUS_ICONS: Record<string, JSX.Element> = {
  "Active": <CheckCircle2 className="w-2.5 h-2.5" />,
  "Under Review": <Clock className="w-2.5 h-2.5" />,
  "At Risk": <AlertCircle className="w-2.5 h-2.5" />,
};

export default function StateReportTable() {
  const [search, setSearch] = useState("");
  const [zoneFilter, setZoneFilter] = useState("All Zones");
  const [statusFilter, setStatusFilter] = useState("All");
  const [zoneOpen, setZoneOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [filterTrigger, setFilterTrigger] = useState(0);
  const filterLoading = useLoading(180, [filterTrigger]);
  const showFilterSkeleton = filterTrigger > 0 && filterLoading;
  const triggerFilter = () => setFilterTrigger((value) => value + 1);
  const scrollContainerRef = useMouseAutoScroll({ speed: 2, activationButton: 'middle' });

  const tableData = useMemo(() =>
    TAX_OFFICES.map((office) => {
      const zone = ZONE_MAP[office.state] || "—";
      const change = office.ytdGrowth;
      const transactions = Math.round(office.collected / 45000);
      const avgFee = Math.round(office.collected / Math.max(1, transactions));
      return {
        state: office.state.replace(" State", ""),
        office: office.fullName,
        zone,
        revenue: office.collected,
        transactions,
        avgFee,
        change,
      };
    }),
    []
  );

  const filtered = useMemo(() => {
    let data = tableData;
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(r => r.state.toLowerCase().includes(q) || r.office.toLowerCase().includes(q));
    }
    if (zoneFilter !== "All Zones") {
      data = data.filter(r => r.zone === zoneFilter);
    }
    if (statusFilter !== "All") {
      data = data.filter(r => getStatus(r.change) === statusFilter);
    }
    return data;
  }, [search, zoneFilter, statusFilter, tableData]);

  const totalRevenue = useMemo(() => filtered.reduce((s, r) => s + r.revenue, 0), [filtered]);
  const totalTx = useMemo(() => filtered.reduce((s, r) => s + r.transactions, 0), [filtered]);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="flex items-center gap-2 text-gray-900 text-sm font-semibold flex-1">
          <FileText className="w-4 h-4 text-gray-400" />
          Full State Report
        </div>

        <div className="relative flex items-center">
          <Search className="w-3 h-3 text-gray-400 absolute left-2.5 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); triggerFilter() }}
            placeholder="Search office or state..."
            className="bg-gray-50 border border-gray-200 rounded-lg pl-7 pr-7 py-1.5 text-gray-600 text-xs placeholder-gray-400 focus:outline-none focus:border-gray-300 w-44"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-2 text-gray-400 hover:text-gray-600">
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => { setZoneOpen(o => !o); setStatusOpen(false); }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-500 hover:border-gray-300 transition-colors"
          >
            <Filter className="w-3 h-3 text-gray-400" />
            {zoneFilter}
            <ChevronDown className={cn("w-3 h-3 text-gray-400 transition-transform", zoneOpen && "rotate-180")} />
          </button>
          {zoneOpen && (
            <div className="absolute right-0 top-9 z-20 bg-white border border-gray-200 rounded-xl shadow-xl py-1 w-44 text-xs">
              {ZONE_OPTS.map((z) => (
                <button
                  key={z}
                  onClick={() => { setZoneFilter(z); setZoneOpen(false); triggerFilter() }}
                  className={cn("w-full text-left px-3 py-2 hover:bg-gray-50 transition-colors", zoneFilter === z ? "text-gray-900 font-medium" : "text-gray-500")}
                >
                  {z}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => { setStatusOpen(o => !o); setZoneOpen(false); }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-500 hover:border-gray-300 transition-colors"
          >
            {statusFilter}
            <ChevronDown className={cn("w-3 h-3 text-gray-400 transition-transform", statusOpen && "rotate-180")} />
          </button>
          {statusOpen && (
            <div className="absolute right-0 top-9 z-20 bg-white border border-gray-200 rounded-xl shadow-xl py-1 w-36 text-xs">
              {STATUS_OPTS.map((s) => (
                <button
                  key={s}
                  onClick={() => { setStatusFilter(s); setStatusOpen(false); triggerFilter() }}
                  className={cn("w-full text-left px-3 py-2 hover:bg-gray-50 transition-colors", statusFilter === s ? "text-gray-900 font-medium" : "text-gray-500")}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {(search || statusFilter !== "All" || zoneFilter !== "All Zones") && (
          <button
            onClick={() => { setSearch(""); setStatusFilter("All"); setZoneFilter("All Zones"); }}
            className="text-gray-400 hover:text-gray-600 text-xs flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>

      {(zoneOpen || statusOpen) && (
        <div className="fixed inset-0 z-10" onClick={() => { setZoneOpen(false); setStatusOpen(false); }} />
      )}

      <div className="overflow-hidden rounded-xl border border-gray-100">
        <div
          ref={scrollContainerRef}
          data-lenis-prevent
          aria-label="Full State Report results"
          className="max-h-80 overflow-y-auto overscroll-contain"
        >
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-200 sticky top-0 bg-white z-10">
                {["#", "State", "Office", "Zone", "Revenue", "Tx Count", "Avg Fee", "Change", "Status"].map((h) => (
                  <th key={h} className={cn("text-gray-400 font-medium pb-2 pr-3 whitespace-nowrap", ["#", "State", "Office", "Zone"].includes(h) ? "text-left" : "text-right")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {showFilterSkeleton ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2.5 pr-3"><span className="skeleton inline-block h-3 w-4 rounded" /></td>
                    <td className="py-2.5 pr-3"><span className="skeleton inline-block h-3 w-24 rounded" /></td>
                    <td className="py-2.5 pr-3"><span className="skeleton inline-block h-3 w-32 rounded" /></td>
                    <td className="py-2.5 pr-3"><span className="skeleton inline-block h-3 w-16 rounded" /></td>
                    <td className="py-2.5 pr-3 text-right"><span className="skeleton inline-block h-3 w-20 rounded ml-auto" /></td>
                    <td className="py-2.5 pr-3 text-right"><span className="skeleton inline-block h-3 w-16 rounded ml-auto" /></td>
                    <td className="py-2.5 pr-3 text-right"><span className="skeleton inline-block h-3 w-16 rounded ml-auto" /></td>
                    <td className="py-2.5 pr-3 text-right"><span className="skeleton inline-block h-3 w-12 rounded ml-auto" /></td>
                    <td className="py-2.5 text-right"><span className="skeleton inline-block h-3 w-16 rounded ml-auto" /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-gray-400">No offices match your current filters</td>
                </tr>
              ) : (
                filtered.map((row, i) => {
                  const status = getStatus(row.change);
                  const isPos = row.change >= 0;
                  return (
                    <tr key={row.state} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-2.5 pr-3 text-gray-400">{i + 1}</td>
                      <td className="py-2.5 pr-3 text-gray-800 font-medium">{row.state}</td>
                      <td className="py-2.5 pr-3 text-gray-500">{row.office}</td>
                      <td className="py-2.5 pr-3 text-gray-400">{row.zone}</td>
                      <td className="py-2.5 pr-3 text-right text-gray-900 font-semibold">₦{(row.revenue / 1_000_000).toFixed(1)}M</td>
                      <td className="py-2.5 pr-3 text-right text-gray-500">{row.transactions.toLocaleString()}</td>
                      <td className="py-2.5 pr-3 text-right text-gray-500">₦{row.avgFee.toLocaleString()}</td>
                      <td className="py-2.5 pr-3 text-right">
                        <span className={cn(
                          "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full font-medium text-[10px]",
                          isPos ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
                        )}>
                          {isPos ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                          {Math.abs(row.change)}%
                        </span>
                      </td>
                      <td className="py-2.5 text-right">
                        <span className={cn(
                          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium",
                          STATUS_STYLES[status]
                        )}>
                          {STATUS_ICONS[status]}
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            {filtered.length > 0 && (
              <tfoot>
                <tr className="border-t border-gray-200 sticky bottom-0 bg-white z-10">
                  <td colSpan={4} className="py-3 pr-3 text-gray-400 text-xs">Total ({filtered.length} offices)</td>
                  <td className="py-3 pr-3 text-right text-gray-900 font-bold">₦{(totalRevenue / 1_000_000).toFixed(0)}M</td>
                  <td className="py-3 pr-3 text-right text-gray-600 font-semibold">{totalTx.toLocaleString()}</td>
                  <td colSpan={3} />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
