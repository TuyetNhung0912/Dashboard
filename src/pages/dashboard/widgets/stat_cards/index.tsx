import { useEffect, useState } from "react";
import { getSummary, type Summary } from "../../../../apis/summaryApi";
import { formatCurrency } from "../../../../utils/formatCurrency";
import StatCard from "./components/StatCard";

const formatPercentage = (value: number) =>
  `${(Math.abs(value) * 100).toFixed(1)}%`;

export default function StatCards() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchSummary() {
      try {
        setLoading(true);
        setError(null);

        const result = await getSummary("30d", "all");

        if (!cancelled) setSummary(result);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Không tải được số liệu"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchSummary();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Đang tải số liệu...</p>;
  }

  if (error || !summary) {
    return <p className="text-sm text-red-500">{error ?? "Không có dữ liệu"}</p>;
  }

  const cards = [
    {
      label: "Doanh thu",
      value: formatCurrency(summary.revenue),
      change: formatPercentage(summary.change.revenue),
      comparison: formatCurrency(summary.previous.revenue),
      isGood: summary.change.revenue >= 0,
      isIncrease: summary.change.revenue >= 0,
    },
    {
      label: "Số đơn hoàn tất",
      value: summary.orders.toLocaleString("en-US"),
      change: formatPercentage(summary.change.orders),
      comparison: summary.previous.orders.toLocaleString("en-US"),
      isGood: summary.change.orders >= 0,
      isIncrease: summary.change.orders >= 0,
    },
    {
      label: "Giá trị TB / đơn (AOV)",
      value: formatCurrency(summary.aov),
      change: formatPercentage(summary.change.aov),
      comparison: formatCurrency(summary.previous.aov),
      isGood: summary.change.aov >= 0,
      isIncrease: summary.change.aov >= 0,
    },
    {
      label: "Tỉ lệ hoàn tiền",
      value: formatPercentage(summary.refundRate),
      change: formatPercentage(summary.change.refundRate),
      comparison: formatPercentage(summary.previous.refundRate),
      isGood: summary.change.refundRate <= 0,
      isIncrease: summary.change.refundRate >= 0,
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}