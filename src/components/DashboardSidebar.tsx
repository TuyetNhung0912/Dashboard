import { User, LayoutDashboard, ShoppingBag, Package2Icon, ChartLine } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard, active: true },
  { label: "Orders", href: "/orders", icon: ShoppingBag },
  { label: "Products", href: "/products", icon: Package2Icon },
  { label: "Customers", href: "/customers", icon: User },
];

export default function DashboardSidebar() {
  return (
    <div className="flex min-h-screen w-55 shrink-0 flex-col bg-[#111827] px-4 py-6 text-white">
      <div className="mb-7 flex items-center gap-2.5 px-2">
        <span className="grid size-8 place-items-center rounded-lg bg-[#2563eb] text-white">
          <ChartLine size={19} strokeWidth={2} />
        </span>
        <span className="whitespace-nowrap text-[15px] font-bold tracking-tight">Brewline Admin</span>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map(({ label, href, icon: Icon, active }) => (
          <Link
            className={`flex h-9.75 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${active ? "bg-[#1f2937] font-semibold text-white" : "font-normal text-[#d1d5db] hover:bg-[#1b2433] hover:text-white"}`}
            to={href}
            key={label}
          >
            <Icon size={18} strokeWidth={1.8} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-5">
        <div aria-hidden="true" className="mb-3 h-px w-full rounded bg-[#374151]" />
        <div className="px-3 text-[13px]">
          <strong className="block font-semibold text-white">Intern Demo</strong>
          <small className="mt-1 block text-[11px] text-[#9ca3af]">intern@example.com</small>
          <div className="mt-3 inline-flex select-none rounded-md border border-dashed border-[#4c1d95]  px-2.5 py-1.5 text-[11px] font-semibold text-[#c4b5fd]">
            GET /me
          </div>
        </div>
      </div>
    </div>
  );
}
