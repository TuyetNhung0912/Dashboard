const categories = [
  { name: "Merchandise", amount: "$4,438.05", value: 100 },
  { name: "Coffee & Tea", amount: "$4,193.45", value: 94 },
  { name: "Gift Cards", amount: "$3,000.00", value: 68 },
  { name: "Bakery", amount: "$2,088.50", value: 47 },
  { name: "Grocery", amount: "$1,936.55", value: 44 },
  { name: "Snacks", amount: "$1,484.72", value: 33 },
];

export default function CategoryChart() {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">
        Doanh thu theo danh mục
      </h3>

      <ul className="space-y-3">
        {categories.map((category) => (
          <li key={category.name}>
            <div className="mb-1 flex items-center justify-between gap-3 text-[11px]">
              <span className="truncate text-slate-700">{category.name}</span>
              <span className="shrink-0 font-medium text-slate-900">
                {category.amount}
              </span>
            </div>
            <div
              role="meter"
              aria-label={`Doanh thu ${category.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={category.value}
              className="h-1.5 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-blue-600"
                style={{ width: `${category.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[10px] text-slate-500">
        * Tổng theo line item (trước thuế & giảm giá)
      </p>
    </article>
  );
}
