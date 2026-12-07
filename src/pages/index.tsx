import { getSummary, type Summary } from "../apis/summaryApi";
import CategoryChart from "../components/CategoryChart";
import ChannelsChart from "../components/ChannelsChart";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import OrdersTable from "../components/OrdersTable";
import RevenueChart from "../components/RevenueChart";
import StatCard from "../components/StatCard";
import TopProducts from "../components/TopProducts";
import { useEffect, useState } from "react";
import { getOrders, type Order } from "../apis/ordersApi";
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
function formatPercentage(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}
export default function Home() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [ordersLoading, setOrdersLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;

    async function fetchOrders() {
      try {
        setOrdersLoading(true);
        const result = await getOrders(page);

        if (!cancelled) {
          setOrders(result.orders);
          setTotalCount(result.totalCount);
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Đã xảy ra lỗi khi tải đơn hàng"
          );
        }
      } finally {
        if (!cancelled) {
          setOrdersLoading(false);
        }
      }
    }

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [page]);
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getSummary("30d", "all");
        setSummary(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Đã xảy ra lỗi khi tải dữ liệu"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);
  const stats = summary
    ? [
      {
        label: "Doanh thu (đơn completed)",
        value: currencyFormatter.format(summary.revenue),
        change: formatPercentage(Math.abs(summary.change.revenue)),
        comparison: currencyFormatter.format(summary.previous.revenue),
        isGood: summary.change.revenue >= 0,
        isIncrease: summary.change.revenue >= 0,
      },
      {
        label: "Số đơn hoàn tất",
        value: summary.orders.toLocaleString("en-US"),
        change: formatPercentage(Math.abs(summary.change.orders)),
        comparison: summary.previous.orders.toLocaleString("en-US"),
        isGood: summary.change.orders >= 0,
        isIncrease: summary.change.orders >= 0,
      },
      {
        label: "Giá trị TB / đơn (AOV)",
        value: currencyFormatter.format(summary.aov),
        change: formatPercentage(Math.abs(summary.change.aov)),
        comparison: currencyFormatter.format(summary.previous.aov),
        isGood: summary.change.aov >= 0,
        isIncrease: summary.change.aov >= 0,
      },
      {
        label: "Tỉ lệ hoàn tiền",
        value: formatPercentage(summary.refundRate),
        change: formatPercentage(Math.abs(summary.change.refundRate)),
        comparison: formatPercentage(summary.previous.refundRate),
        isGood: summary.change.refundRate <= 0,
        isIncrease: summary.change.refundRate >= 0,
      },
    ]
    : [];

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900 md:flex-row">
      <DashboardSidebar />
      <main className="flex-1">
        <DashboardHeader title="Tổng quan doanh thu" />
        <section aria-label="Thống kê tổng quan" className="p-5 md:p-6">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {loading && (
              <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
            )}
            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}
            {!loading && !error &&
              stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <RevenueChart
              storeId={summary?.storeId ?? "all"}
              from={summary?.from ?? ""}
            />
            <CategoryChart />
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <ChannelsChart />
            <TopProducts />
          </div>
          <div className="mt-5 flex w-full flex-col gap-4">
            <OrdersTable
              orders={orders}
              page={page}
              totalCount={totalCount}
              loading={loading}
              onPageChange={setPage}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
