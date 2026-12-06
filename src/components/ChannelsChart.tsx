
import { useEffect, useState } from "react";
import { getChannelRevenue, type ChannelRevenue } from "../apis/channelRevenueApi";

export default function ChannelChart() {
  const [channels, setChannels] = useState<ChannelRevenue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchChannelRevenue() {
      try {
        setLoading(true);
        setError("");

        const data = await getChannelRevenue("30d", "all");
        setChannels(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Không thể tải dữ liệu kênh bán"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchChannelRevenue();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  const totalOrders = channels.reduce(
    (total, channel) => total + channel.orders,
    0
  );

  const channelColors: Record<string, string> = {
    in_store: "#2563eb",
    online: "#f59e0b",
    mobile_app: "#0f766e",
  };
  const channelNames: Record<string, string> = {
    in_store: "Tại cửa hàng",
    online: "Online",
    mobile_app: "Mobile app",
};
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-900">
        Kênh bán
      </h3>

      {loading ? (
        <p className="mt-4 text-sm text-slate-500">
          Đang tải dữ liệu...
        </p>
      ) : error ? (
        <p className="mt-4 text-sm text-red-500">{error}</p>
      ) : channels.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">
          Không có dữ liệu.
        </p>
      ) : (
        <>
          <div
            role="img"
            aria-label="Phân bổ đơn hàng theo kênh bán"
            className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-slate-100"
          >
            {channels.map((channel) => {
              const share =
                totalOrders > 0
                  ? (channel.orders / totalOrders) * 100
                  : 0;

              return (
                <span
                  key={channel.id}
                  style={{
                    width: `${share}%`,
                    backgroundColor:
                      channelColors[channel.channel] ?? "#64748b",
                  }}
                />
              );
            })}
          </div>

          <ul className="mt-4 space-y-3">
            {channels.map((channel) => (
              <li
                key={channel.id}
                className="flex items-center justify-between gap-3 text-[11px]"
              >
                <span className="flex min-w-0 items-center gap-2 text-slate-700">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 "
                    style={{
                      backgroundColor:
                        channelColors[channel.channel] ?? "#64748b",
                    }}
                  />
                  <span className="truncate">
                   {channelNames[channel.channel] ?? channel.channel} · {channel.orders} đơn
                  </span>
                </span>

                <span className="shrink-0 font-semibold text-slate-900">
                  {formatCurrency(channel.revenue)}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
