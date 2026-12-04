const revenuePoints = [
  [48, 118],
  [72, 132],
  [96, 96],
  [120, 111],
  [144, 76],
  [168, 132],
  [192, 81],
  [216, 119],
  [240, 134],
  [264, 104],
  [288, 116],
  [312, 138],
  [336, 143],
  [360, 150],
  [384, 101],
  [408, 140],
  [432, 126],
  [456, 116],
  [480, 134],
  [504, 158],
  [528, 122],
  [552, 58],
  [576, 84],
  [600, 38],
  [624, 96],
  [648, 104],
  [672, 148],
  [696, 163],
];

const linePath = revenuePoints
  .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
  .join(" ");

const gridLines = [
  { y: 30, label: "$1,200" },
  { y: 70, label: "$900" },
  { y: 110, label: "$600" },
  { y: 150, label: "$300" },
  { y: 190, label: "$0" },
];

const dates = [
  { x: 48, label: "04/11" },
  { x: 210, label: "11/11" },
  { x: 372, label: "18/11" },
  { x: 534, label: "25/11" },
  { x: 696, label: "03/12" },
];

export default function RevenueChart() {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
      <h3 className="mb-3 text-sm font-semibold text-slate-900">
        Doanh thu theo ngày
      </h3>

      <svg
        viewBox="0 0 720 220"
        role="img"
        aria-label="Biểu đồ đường doanh thu theo ngày từ 4 tháng 11 đến 3 tháng 12"
        className="h-56 w-full overflow-visible"
        preserveAspectRatio="none"
      >
        {gridLines.map(({ y, label }) => (
          <g key={label}>
            <text x="0" y={y + 4} className="fill-slate-500 text-[10px]">
              {label}
            </text>
            <line
              x1="44"
              y1={y}
              x2="710"
              y2={y}
              stroke="#e2e8f0"
              strokeDasharray="3 4"
            />
          </g>
        ))}

        <path
          d={linePath}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {dates.map(({ x, label }) => (
          <text
            key={label}
            x={x}
            y="214"
            textAnchor={x === 48 ? "start" : x === 696 ? "end" : "middle"}
            className="fill-slate-500 text-[10px]"
          >
            {label}
          </text>
        ))}
      </svg>
    </article>
  );
}
