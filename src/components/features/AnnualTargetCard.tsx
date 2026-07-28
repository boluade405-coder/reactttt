type AnnualTargetCardProps = {
  title: string
  value: string
  updatedDate: string
  ytdProgress: string
}

export default function AnnualTargetCard({
  title,
  value,
  updatedDate,
  ytdProgress,
}: AnnualTargetCardProps) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-[#8B1A1A] via-[#A50000] to-[rgba(37,7,7,0.9)] shadow-2xl ring-1 ring-white/10">
      {/* Rectangle 5 Background */}
      <div className="pointer-events-none absolute left-7 top-[170px] h-64 w-96 rounded-[49px] bg-[rgba(255,191,191,0.2)]" />
      
      <div className="relative p-8 md:p-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#FFDDDD]">
          {title}
        </p>
        <p className="mt-4 text-5xl font-medium leading-none text-[#FFAAAA]">
          {value}
        </p>
        <p className="mt-2 text-sm text-[#FFCCCC]">
          {updatedDate}
        </p>

        <div className="mt-8 overflow-hidden bg-white/0 p-4">
          <div className="flex items-center justify-between text-sm text-[#FFDDDD]">
            <span>YTD Progress</span>
            <span className="font-semibold">{ytdProgress}</span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[49%] rounded-full bg-[#FFAAAA] shadow-[0_0_20px_rgba(255,170,170,0.35)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
