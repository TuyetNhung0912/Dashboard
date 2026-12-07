"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
type DashboardHeaderProps = {
  title: string;
};

const dateRanges = ["7 ngày", "30 ngày", "90 ngày"];

export default function DashboardHeader({ title }: DashboardHeaderProps) {
  const [selectedRange, setSelectedRange] = useState("30 ngày");

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">
           04/11/2026 – 03/12/2026 · so với 30 ngày trước đó
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div
          aria-label="Chọn khoảng thời gian"
          className="flex rounded-lg bg-slate-100 p-1"
          role="group"
        >
          {dateRanges.map((range) => (
            <button
              key={range}
              type="button"
              aria-pressed={selectedRange === range}
              onClick={() => setSelectedRange(range)}
              className={`rounded-md px-3 py-2 text-xs transition-colors ${
                selectedRange === range
                  ? "bg-white font-semibold text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-600">
          <span>Cửa hàng</span>
          <select
            defaultValue="all"
            aria-label="Chọn cửa hàng"
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-500"
          >
            <option value="all">Tất cả cửa hàng</option>
            <option value="la">Downtown LA</option>
            <option value="brooklyn">Brooklyn Heights</option>
            <option value="riverborth">River North</option>
            <option value="southcongress">South Congress</option>
            <option value="capitolhill">Capitol Hill</option>
            <option value="capitolhill">Capitol Hill</option>
          </select>
        </label>

        <button
          type="button"
          aria-label="Làm mới dữ liệu"
          title="Làm mới dữ liệu"
          onClick={() => window.location.reload()}
          className="flex size-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-lg text-slate-700 transition-colors hover:bg-slate-50"
        >
          <RotateCw size={18}/>
        </button>
      </div>
    </header>
  );
}
