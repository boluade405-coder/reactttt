type SmallKPICardProps = {
  title?: string
  value: string
  subtitle?: string
  showTitle: boolean
}

export default function SmallKPICard({ title, value, subtitle, showTitle }: SmallKPICardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white/95 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80">
      {showTitle && title ? (
        <p className="text-xs uppercase tracking-[0.28em] text-gray-500 dark:text-slate-400">
          {title}
        </p>
      ) : null}
      <p className="mt-3 text-4xl font-semibold text-gray-900 dark:text-white">
        {value}
      </p>
      {subtitle ? (
        <p className="mt-2 text-sm text-gray-500 dark:text-slate-400">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
