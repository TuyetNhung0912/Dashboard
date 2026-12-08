import { useEffect, useState } from "react";
import { getCategoryRevenue, type CategoryRevenue } from "../../../../apis/categoryRevenueApi";
import CategoryChart from "./components/CategoryChart";

export default function CategoryRevenueWidget() {
    const [data, setData] = useState<CategoryRevenue[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let cancelled = false;
        async function fetchCategoryRevenue() {
            try {
                setLoading(true);
                setError(null);
                const result = await getCategoryRevenue("30d", "all");

                if (!cancelled) {
                    setData(result);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Đã xảy ra lỗi khi tải dữ liệu"
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchCategoryRevenue();

        return () => {
            cancelled = true;
        };
    }, []);

    return <CategoryChart data={data} loading={loading} error={error} />;
}