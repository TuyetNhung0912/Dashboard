import DashboardHeader from "../../components/DashboardHeader";
import DashboardSidebar from "../../components/DashboardSidebar";
import OrderTableFeature from "./widgets/recent_orders";
import CategoryRevenueWidget from "./widgets/category_renvenue";
import StatCards from "./widgets/stat_cards";
import TopProductsWidget from "./widgets/top_products";
import SalesChannelsWidget from "./widgets/sales_channels";
import RevenueWidget from "./widgets/revenue";

export default function DashboardRoute() {
    return (
        <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900 md:flex-row">
            <DashboardSidebar />
            <main className="min-w-0 flex-1">
                <DashboardHeader title="Tổng quan doanh thu" />
                <section>
                    <StatCards />
                    <div className="grid gap-4 lg:grid-cols-3">
                        <RevenueWidget />
                        <CategoryRevenueWidget />
                    </div>
                    <div className="grid gap-4 lg:grid-cols-3">
                        <SalesChannelsWidget />
                        <TopProductsWidget />
                    </div>
                    <div className="mt-5">
                        <OrderTableFeature />
                    </div>
                </section>

            </main>
        </div>
    );
}