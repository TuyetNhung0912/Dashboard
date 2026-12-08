import { useEffect, useState } from "react";
import { getSummary } from "../../../../apis/summaryApi";
import {
  getRevenueDaily,
  type RevenueDaily,
} from "../../../../apis/revenueDailyApi";
import RevenueChart from "./components/RevenueChart";

export default function RevenueWidget() {
  const [data, setData] = useState<RevenueDaily[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadRevenue() {
      try {
        setLoading(true);
        setError(null);

        const summary = await getSummary("30d", "all");
        const revenue = await getRevenueDaily(
          summary.storeId,
          summary.from
        );

        if (!cancelled) {
          setData(revenue);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Không tải được dữ liệu doanh thu"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadRevenue();

    return () => {
      cancelled = true;
    };
  }, []);

  return <RevenueChart data={data} loading={loading} error={error} />;
}