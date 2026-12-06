import { useEffect, useState } from "react";
import { getCategoryRevenue, type CategoryRevenue } from "../apis/categoryRevenueApi";

export default function CategoryChart() {
  const [categoryRevenue, setCategoryRevenue] = useState<CategoryRevenue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchCategoryRevenue = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getCategoryRevenue("30d", "all");
        setCategoryRevenue(data);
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
    fetchCategoryRevenue();
  }, []);
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };
  //Tìm doanh thu lớn nhất
  const maxRevenue = Math.max(
    ...categoryRevenue.map((category) => category.revenue),
    0
  );
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">
        Doanh thu theo danh mục
      </h3>

      {loading ? (
        <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : categoryRevenue.length === 0 ? (
        <p className="text-sm text-slate-500">Không có dữ liệu.</p>
      ) : (
        <ul className="space-y-3">
          {categoryRevenue.map((category) => {
            // Tính phần trăm chiều dài từng thanh
            const percentage =
              maxRevenue > 0
                ? (category.revenue / maxRevenue) * 100
                : 0;

            return (
              <li key={category.id}>
                <div className="mb-1 flex items-center justify-between gap-3 text-[11px]">
                  <span className="truncate text-slate-700">
                    {category.category.name}
                  </span>

                  <span className="shrink-0 font-medium text-slate-900">
                    {formatCurrency(category.revenue)}
                  </span>
                </div>

                <div
                  role="meter"
                  aria-label={`Doanh thu ${category.category.name}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                  className="h-1.5 overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: category.category.color,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-4 text-[10px] text-slate-500">
        * Tổng theo line item (trước thuế & giảm giá)
      </p>
    </article>
  );
}
