const channels = [
  {
    name: "Tại cửa hàng",
    orders: 461,
    revenue: "$9,815.18",
    share: 55,
    color: "#2563eb",
  },
  {
    name: "Online",
    orders: 202,
    revenue: "$4,247.21",
    share: 24,
    color: "#f59e0b",
  },
  {
    name: "Mobile app",
    orders: 176,
    revenue: "$3,509.00",
    share: 21,
    color: "#0f766e",
  },
];

export default function ChannelChart() {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-900">Kênh bán</h3>

      <div
        role="img"
        aria-label="Phân bổ đơn hàng: tại cửa hàng 55%, online 24%, mobile app 21%"
        className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-slate-100"
      >
        {channels.map((channel) => (
          <span
            key={channel.name}
            style={{ width: `${channel.share}%`, backgroundColor: channel.color }}
          />
        ))}
      </div>

      <ul className="mt-4 space-y-3">
        {channels.map((channel) => (
          <li
            key={channel.name}
            className="flex items-center justify-between gap-3 text-[11px]"
          >
            <span className="flex min-w-0 items-center gap-2 text-slate-700">
              <span
                aria-hidden="true"
                className="size-2 shrink-0"
                style={{ backgroundColor: channel.color }}
              />
              <span className="truncate">
                {channel.name} · {channel.orders} đơn
              </span>
            </span>
            <span className="shrink-0 font-semibold text-slate-900">
              {channel.revenue}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
