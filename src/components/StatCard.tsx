type StatCardProps = {
  label: string;
  value: string;
  change: string;
  comparison: string;
  isGood: boolean;
  isIncrease: boolean;
};

export default function StatCard({
  label,
  value,
  change,
  comparison,
  isGood,
  isIncrease  
}: StatCardProps) {
  const badgeColor = isGood ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700";
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <div className="mt-2 flex items-center gap-2 text-[11px]">
        <span className={`rounded-full px-1.5 py-0.5 font-semibold ${badgeColor}`}>
          {isIncrease ? "▲" : "▼"} {change}
        </span>
        <span className="text-slate-500">vs kỳ trước: {comparison}</span>
      </div>
    </article>
  );
}
