import { Input, Select } from "antd";
import { Search } from "lucide-react";

const statusOptions = [
  { label: "Tất cả", value: "all" },
  { label: "Completed", value: "completed" },
  { label: "Pending", value: "pending" },
  { label: "Refunded", value: "refunded" },
  { label: "Cancelled", value: "cancelled" },
];

type OrdersFiltersProps = {
  search: string;
  statuses: string[];
  onSearchChange: (value: string) => void;
  onStatusesChange: (values: string[]) => void;
};

export default function OrdersFilters({
  search,
  statuses,
  onSearchChange,
  onStatusesChange,
}: OrdersFiltersProps) {
  return (
    <div className="flex w-full items-center gap-3">
      <Input
        allowClear
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Tìm mã đơn hoặc khách hàng..."
        prefix={<Search size={16} className="text-slate-400" />}
        className="sm:max-w-sm"
      />
      <div className="flex shrink-0 items-center gap-2">
        {statusOptions.map((status) => {
          const selected = statuses.includes(status.value);
          return (
            <button
              key={status.value}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                if (status.value === "all") {
                  onStatusesChange([]);
                  return;
                }
                const next = statuses.includes(status.value)
                  ? statuses.filter((value) => value !== status.value)
                  : [...statuses.filter((value) => value !== "all"), status.value];

                onStatusesChange(next);
              }}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${selected
                ? "border-black bg-black text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
            >
              {status.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}