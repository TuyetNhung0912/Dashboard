import CategoryChart from "../components/CategoryChart";
import ChannelChart from "../components/ChannelsChart";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import RevenueChart from "../components/RevenueChart";
import StatCard from "../components/StatCard";

const stats = [
  {
    label: "Doanh thu (đơn completed)",
    value: "$17,571.89",
    change: "22.7%",
    comparison: "$14,322.11",
  },
  {
    label: "Số đơn hoàn tất",
    value: "839",
    change: "13.9%",
    comparison: "754",
  },
  {
    label: "Giá trị TB / đơn (AOV)",
    value: "$20.94",
    change: "10.3%",
    comparison: "$18.99",
  },
  {
    label: "Tỉ lệ hoàn tất",
    value: "6.32%",
    change: "9.8%",
    comparison: "7.01%",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900 md:flex-row">
      <DashboardSidebar />
      <main className="flex-1">
        <DashboardHeader title="Tổng quan doanh thu" />
        <section aria-label="Thống kê tổng quan" className="p-5 md:p-6">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
           <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <RevenueChart />
            <CategoryChart />
          </div>
           <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <ChannelChart />
          </div>
        </section>
      </main>
    </div>
  );
}
