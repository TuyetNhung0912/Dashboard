import { type CategoryRevenue } from "../../../../../apis/categoryRevenueApi";
import { formatCurrency } from "../../../../../utils/formatCurrency";

type CategoryChartProps = {
  data: CategoryRevenue[];
  loading: boolean;
  error: string | null;
};

export default function CategoryChart({ data, loading, error }: CategoryChartProps) {
  //Tìm doanh thu lớn nhất
  const maxRevenue = Math.max(...data.map((category) => category.revenue), 0);
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">
        Doanh thu theo danh mục
      </h3>

      {loading ? (
        <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : data.length === 0 ? (
        <p className="text-sm text-slate-500">Không có dữ liệu.</p>
      ) : (
        <ul className="space-y-3">
          {data.map((category) => {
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
    </div>
  );
}
