import { getOrders, type Order } from "../../../../../apis/ordersApi";
import { useEffect, useState } from "react";
import { formatCurrency } from "../../../../../utils/formatCurrency";
import { Pagination } from "antd";
import OrdersFilters from "./OrdersFilters";

const statusColors: Record<string, string> = {
    completed: "bg-[#dcfce7] text-[#166534]",
    pending: "bg-[#fef3c7] text-[#92400e]",
    refunded: "bg-[#ede9fe] text-[#5b21b6]",
    cancelled: "bg-slate-100 text-slate-600",
};
const channelNames: Record<string, string> = {
    in_store: "Tại cửa hàng",
    online: "Online",
    mobile_app: "Mobile app",
};
export default function OrdersTable() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statuses, setStatuses] = useState<string[]>([]);
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [error, setError] = useState<string | null>(null)
    const pageSize = 8;
    const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
    const end = Math.min(page * pageSize, totalCount);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
        return () => clearTimeout(timer);
    }, [search]);
    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, statuses]);
    useEffect(() => {
        let cancelled = false;

        async function fetchOrders() {
            try {
                setOrdersLoading(true);
                setError(null);
                const result = await getOrders(page, debouncedSearch, statuses);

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
    }, [page, debouncedSearch, statuses]);

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
                <h3 className="shrink-0 text-base font-semibold text-slate-900">
                    Đơn hàng gần đây
                </h3>
                <div className="w-full sm:ml-auto sm:w-auto">
                    <OrdersFilters
                        search={search}
                        statuses={statuses}
                        onSearchChange={setSearch}
                        onStatusesChange={setStatuses}
                    />
                </div>
            </div>
            <div className="w-full pt-3">
                <table className="w-full text-center text-[11px]">
                    <thead className="border-b border-slate-200 text-[11px]">
                        <tr>
                            <th className="pb-2 font-semibold text-[#4b5563]">Mã đơn</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Khách hàng</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Cửa hàng</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Kênh</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Trạng thái</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Số lượng</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Tổng</th>
                            <th className="pb-2 font-semibold text-[#4b5563]">Thời gian (UTC)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {ordersLoading ? (
                            <tr>
                                <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                                    Đang tải đơn hàng...
                                </td>
                            </tr>
                        ) : error ? (
                            <p className="text-sm text-red-500">{error}</p>
                        ) : orders.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                                    Không tìm thấy đơn hàng.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr key={order.id}>
                                    <td className="whitespace-nowrap px-5 py-3 font-medium text-[#1d4ed8]">
                                        {order.code}
                                    </td>
                                    <td className="px-5 py-3 text-[#111827] font-semibold">
                                        {order.customer?.name ?? "Khách chưa xác định"}
                                    </td>
                                    <td className="px-5 py-3">
                                        {order.store?.name ?? order.storeId}
                                    </td>
                                    <td className="px-5 py-3">
                                        {channelNames[order.channel]}
                                    </td>
                                    <td className="px-5 py-3">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusColors[order.status] ??
                                                "bg-slate-100 text-slate-600"
                                                }`}
                                        >
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        {order.itemsCount}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-3 text-center font-medium">
                                        {formatCurrency(order.total)}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-3 text-[11px] text-slate-900">
                                        {new Date(order.createdAt).toLocaleString("en-GB", { day: "2-digit", month: "2-digit", timeZone: "UTC" })}{" "} {new Date(order.createdAt).toLocaleString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" })}
                                    </td>

                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
                <div className="flex justify-between border-t border-slate-200 px-5 py-3">
                    <span className="text-sm text-slate-600">
                        Hiển thị {start} - {end} / {totalCount.toLocaleString("en-US")} đơn
                    </span>
                    <Pagination
                        current={page}
                        total={totalCount}
                        pageSize={8}
                        onChange={(nextPage) => setPage(nextPage)}
                        showSizeChanger={false}
                        disabled={ordersLoading}
                    />
                </div>
            </div>
        </div>
    );
}