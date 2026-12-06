import { useEffect, useState } from "react";
import { getRevenueDaily, type RevenueDaily } from "../apis/revenueDailyApi";

type RevenueChartProps = {
  storeId: string;
  from: string;
};

export default function RevenueChart({ storeId, from }: RevenueChartProps) {
  const [revenueData, setRevenueData] = useState<RevenueDaily[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!from) return;
    const fetchRevenueData = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getRevenueDaily(storeId, from);
        setRevenueData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch revenue data");
      } finally {
        setLoading(false);
      }
    };

    fetchRevenueData();
  }, [storeId, from]);
  if (!from || loading) {
    return (
      <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">
          Doanh thu theo ngày
        </h3>
        <div className="flex h-56 items-center justify-center">
          <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
        </div>
      </article>
    );
  }
  if (error) {
    return (
      <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">
          Doanh thu theo ngày
        </h3>
        <div className="flex h-56 items-center justify-center">
          <p className="text-sm text-red-500">{error}</p>
        </div>
      </article>
    );
  }
  if (revenueData.length === 0) {
    return (
      <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">
          Doanh thu theo ngày
        </h3>
        <div className="flex h-56 items-center justify-center">
          <p className="text-sm text-slate-500">Không có dữ liệu</p>
        </div>
      </article>
    );
  }
  // Xác định doanh thu lớn nhất để tính tỷ lệ biểu đồ.
  const maxRevenue = Math.ceil(Math.max(...revenueData.map((item) => item.revenue)) / 200) * 200;

  // Chuyển doanh thu thành tọa độ SVG.
  const revenuePoints = revenueData.map((item, index) => {
    const x = revenueData.length === 1 ? 372 : 48 + (index / (revenueData.length - 1)) * 648;
    const y = 190 - (item.revenue / maxRevenue) * 160;

    return { x, y, date: item.date, revenue: item.revenue };
  });
  const linePath = revenuePoints.map(({ x, y }, index) => {
    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
  const areaPath = revenuePoints.length
    ? `${linePath} L ${revenuePoints[revenuePoints.length - 1].x} 190 L ${revenuePoints[0].x} 190 Z`
    : "";
  // Tạo 5 đường lưới theo doanh thu tối đa.
  const gridLines = Array.from({ length: 5 }, (_, index) => {
    const value = maxRevenue - (maxRevenue / 4) * index;
    const y = 30 + (index * 40);
    return { y, label: `$${value.toLocaleString("en-US")}` };
  });
  // Hiển thị tối đa 5 mốc ngày trên trục ngang.
  const dateIndexes = Array.from(
    { length: Math.min(5, revenuePoints.length) },
    (_, index) => {
      if (revenuePoints.length <= 5) return index;

      return Math.round((index / 4) * (revenuePoints.length - 1));
    }
  );
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
      <h3 className="mb-3 text-sm font-semibold text-slate-900">
        Doanh thu theo ngày
      </h3>

      <svg
        viewBox="0 0 720 220"
        role="img"
        aria-label="Biểu đồ đường doanh thu theo ngày"
        className="h-56 w-full overflow-visible"
        preserveAspectRatio="none"
      >
        {gridLines.map(({ y, label }) => (
          <g key={y}>
            <text
              x="0"
              y={y + 4}
              className="fill-slate-500 text-[10px]"
            >
              {label}
            </text>

            <line
              x1="44"
              y1={y}
              x2="710"
              y2={y}
              stroke="#e2e8f0"
              strokeDasharray="3 4"
            />
          </g>
        ))}
        {/* Vùng màu bên dưới đường line */}
        <path
          d={areaPath}
          fill="#2563eb"
          fillOpacity="0.12"
        />
        <path
          d={linePath}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {dateIndexes.map((index) => {
          const point = revenuePoints[index];

          const dateLabel = new Date(
            `${point.date}T00:00:00`
          ).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
          });

          return (
            <text
              key={point.date}
              x={point.x}
              y="214"
              textAnchor={
                index === 0
                  ? "start"
                  : index === revenuePoints.length - 1
                    ? "end"
                    : "middle"
              }
              className="fill-slate-500 text-[10px]"
            >
              {dateLabel}
            </text>
          );
        })}
      </svg>
    </article>
  )
};