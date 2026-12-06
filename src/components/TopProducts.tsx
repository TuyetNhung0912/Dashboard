import { useEffect, useState } from "react";
import { getTopProducts } from "../apis/productApi";
interface TopProduct {
    id: string;
    rank: number;
    name: string;
    category: string;
    units: number;
    revenue: number;
}
export default function TopProducts() {
    const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        async function fetchTopProducts() {
            try {
                setLoading(true);
                setError("");
                const data = await getTopProducts();
                setTopProducts(data);
            } catch (error) {
                setError(error instanceof Error ? error.message : "Không thể tải dữ liệu sản phẩm");
            } finally {
                setLoading(false);
            }
        }
        fetchTopProducts();
    }, []);
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(value);
    }
    return (
        <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold text-slate-900">
                Top 5 sản phẩm
            </h3>
            {loading ? (
                <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
            ) : error ? (
                <p className="text-sm text-red-500">{error}</p>
            ) : (
                <table className="w-full text-center text-[11px]">
                    <thead className="border-b border-slate-200 text-[11px]">
                        <tr>
                            <th className="pb-2 font-medium text-[#4b5563]">#</th>
                            <th className="pb-2 font-medium text-[#4b5563]">Sản phẩm</th>
                            <th className="pb-2 font-medium text-[#4b5563]">Danh mục</th>
                            <th className="pb-2 font-medium text-[#4b5563]">Đã bán</th>
                            <th className="pb-2 font-medium text-[#4b5563]">Doanh thu</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topProducts.map(product => (
                            <tr key={product.id} className="border-b border-slate-200">
                                <td className="py-2 font-medium text-slate-700">{product.rank}</td>
                                <td className="py-2 font-semibold text-[#111827]">{product.name}</td>
                                <td className="py-2 text-slate-700">{product.category}</td>
                                <td className="py-2 text-slate-700">{product.units}</td>
                                <td className="py-2 font-semibold text-[#111827]">{formatCurrency(product.revenue)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </article>
    );
}