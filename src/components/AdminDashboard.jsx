import { useState, useEffect, useMemo, useRef } from "react";

// ---------- Inline SVG icons ----------
const Icon = {
  Logo: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 6l8-4 8 4-8 4-8-4z" fill="currentColor" />
      <path d="M4 12l8 4 8-4M4 18l8 4 8-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Dashboard: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" />
      <rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" />
    </svg>
  ),
  Orders: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><path d="M3 6h18M16 10a4 4 0 01-8 0" />
    </svg>
  ),
  Products: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
    </svg>
  ),
  Customers: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Analytics: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 3v18h18" /><path d="M7 14l4-4 4 4 5-6" />
    </svg>
  ),
  Discounts: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  Settings: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  Search: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Bell: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  ),
  Sun: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ),
  Moon: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  ),
  Dollar: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    </svg>
  ),
  Cart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
    </svg>
  ),
  Users: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Trend: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Up: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
    </svg>
  ),
  Down: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
    </svg>
  ),
  Menu: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  Chevron: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  Download: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
};

// ---------- Mock data ----------
const NAV = [
  { key: "Dashboard", icon: Icon.Dashboard },
  { key: "Orders", icon: Icon.Orders, badge: 14 },
  { key: "Products", icon: Icon.Products },
  { key: "Customers", icon: Icon.Customers },
  { key: "Analytics", icon: Icon.Analytics },
  { key: "Discounts", icon: Icon.Discounts },
  { key: "Settings", icon: Icon.Settings },
];

const REVENUE_RANGES = {
  "Last 7 days": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    current: [4200, 5100, 4800, 6200, 7100, 8400, 7600],
    previous: [3800, 4400, 4600, 5500, 6200, 7100, 6900],
    yLabel: "$",
  },
  "Last 30 days": {
    labels: ["W1", "W2", "W3", "W4"],
    current: [28400, 31200, 29800, 36500],
    previous: [25100, 27800, 28200, 31900],
    yLabel: "$",
  },
  "Last 90 days": {
    labels: ["Jan", "Feb", "Mar"],
    current: [98400, 112300, 124800],
    previous: [86200, 95400, 108100],
    yLabel: "$",
  },
  "This year": {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    current: [32000, 38500, 41200, 39800, 47600, 52300, 48900, 55400, 61200, 58700, 64500, 71200],
    previous: [28400, 31200, 35600, 36800, 41200, 44500, 43800, 48700, 52400, 51800, 55200, 60800],
    yLabel: "$",
  },
};

const CATEGORIES = [
  { name: "Electronics", value: 38, color: "#6366f1" },
  { name: "Apparel", value: 24, color: "#8b5cf6" },
  { name: "Home & Living", value: 18, color: "#ec4899" },
  { name: "Beauty", value: 12, color: "#f59e0b" },
  { name: "Sports", value: 8, color: "#10b981" },
];

const ORDERS = [
  { id: "ORD-10248", customer: "Emma Thompson", product: "Sony WH-1000XM5 Headphones", date: "2025-04-18", status: "Delivered", amount: 399.99 },
  { id: "ORD-10249", customer: "Liam Rodriguez", product: "Apple MacBook Air M3", date: "2025-04-18", status: "Processing", amount: 1299.0 },
  { id: "ORD-10250", customer: "Olivia Chen", product: "Nike Air Max 90", date: "2025-04-17", status: "Pending", amount: 129.95 },
  { id: "ORD-10251", customer: "Noah Patel", product: "Dyson V15 Vacuum", date: "2025-04-17", status: "Delivered", amount: 749.0 },
  { id: "ORD-10252", customer: "Ava Müller", product: "Kindle Paperwhite", date: "2025-04-16", status: "Cancelled", amount: 159.99 },
  { id: "ORD-10253", customer: "Ethan Williams", product: "Logitech MX Master 3S", date: "2025-04-16", status: "Delivered", amount: 99.0 },
  { id: "ORD-10254", customer: "Sophia Nakamura", product: "Le Creuset Dutch Oven", date: "2025-04-15", status: "Processing", amount: 379.5 },
  { id: "ORD-10255", customer: "Mason Garcia", product: "Samsung Galaxy S25", date: "2025-04-15", status: "Pending", amount: 999.0 },
  { id: "ORD-10256", customer: "Isabella Rossi", product: "Hydro Flask 32oz", date: "2025-04-14", status: "Delivered", amount: 44.95 },
  { id: "ORD-10257", customer: "James O'Connor", product: "iPad Pro 13\"", date: "2025-04-14", status: "Delivered", amount: 1099.0 },
];

const STATUS_STYLES = {
  Delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  Cancelled: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  Processing: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
};

// ---------- Hooks ----------
function useCountUp(target, duration = 1500) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

// ---------- KPI card ----------
function KpiCard({ label, value, prefix = "", suffix = "", trend, color, IconComp, decimals = 0 }) {
  const animated = useCountUp(value);
  const formatted = animated.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const positive = trend >= 0;
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-5 flex flex-col gap-4 border border-slate-100 dark:border-slate-700/50">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <IconComp className="w-5 h-5 text-white" />
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${positive ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400" : "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400"}`}>
          {positive ? <Icon.Up className="w-3 h-3" /> : <Icon.Down className="w-3 h-3" />}
          {Math.abs(trend)}%
        </span>
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
        <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1 tracking-tight">
          {prefix}{formatted}{suffix}
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">vs last month</p>
      </div>
    </div>
  );
}

// ---------- Line chart ----------
function LineChart({ data }) {
  const W = 640, H = 280, P = { l: 50, r: 20, t: 20, b: 30 };
  const innerW = W - P.l - P.r, innerH = H - P.t - P.b;
  const all = [...data.current, ...data.previous];
  const maxY = Math.ceil(Math.max(...all) / 10000) * 10000 || Math.max(...all) * 1.1;
  const minY = 0;
  const n = data.labels.length;
  const xAt = (i) => P.l + (n === 1 ? innerW / 2 : (i * innerW) / (n - 1));
  const yAt = (v) => P.t + innerH - ((v - minY) / (maxY - minY)) * innerH;

  // smooth path using cardinal-ish curve
  const pathFor = (vals) => {
    if (!vals.length) return "";
    const pts = vals.map((v, i) => [xAt(i), yAt(v)]);
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const cx = (x1 + x2) / 2;
      d += ` C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
    }
    return d;
  };

  const areaPath = pathFor(data.current) +
    ` L ${xAt(n - 1)} ${P.t + innerH} L ${xAt(0)} ${P.t + innerH} Z`;

  const yTicks = 4;
  const ticks = Array.from({ length: yTicks + 1 }, (_, i) => minY + ((maxY - minY) * i) / yTicks);

  const [hover, setHover] = useState(null);
  const svgRef = useRef(null);

  const handleMove = (e) => {
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    let nearest = 0, best = Infinity;
    for (let i = 0; i < n; i++) {
      const d = Math.abs(xAt(i) - x);
      if (d < best) { best = d; nearest = i; }
    }
    setHover(nearest);
  };

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        onMouseMove={handleMove}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>

        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={P.l} x2={W - P.r} y1={yAt(t)} y2={yAt(t)} stroke="currentColor" className="text-slate-200 dark:text-slate-700" strokeDasharray="3 3" />
            <text x={P.l - 8} y={yAt(t) + 4} textAnchor="end" className="fill-slate-400 dark:fill-slate-500" fontSize="10">
              ${(t / 1000).toFixed(0)}k
            </text>
          </g>
        ))}

        {data.labels.map((lbl, i) => (
          <text key={lbl} x={xAt(i)} y={H - 8} textAnchor="middle" className="fill-slate-400 dark:fill-slate-500" fontSize="10">
            {lbl}
          </text>
        ))}

        <path d={areaPath} fill="url(#revFill)" />
        <path d={pathFor(data.previous)} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
        <path d={pathFor(data.current)} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />

        {data.current.map((v, i) => (
          <circle key={i} cx={xAt(i)} cy={yAt(v)} r={hover === i ? 5 : 3} fill="#6366f1" stroke="white" strokeWidth="2" />
        ))}

        {hover !== null && (
          <line x1={xAt(hover)} x2={xAt(hover)} y1={P.t} y2={P.t + innerH} stroke="#6366f1" strokeOpacity="0.3" />
        )}
      </svg>

      {hover !== null && (
        <div
          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none bg-slate-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg whitespace-nowrap"
          style={{
            left: `${(xAt(hover) / W) * 100}%`,
            top: `${(yAt(data.current[hover]) / H) * 100}%`,
            marginTop: "-8px",
          }}
        >
          <div className="font-semibold">{data.labels[hover]}</div>
          <div className="text-indigo-300">This year: ${data.current[hover].toLocaleString()}</div>
          <div className="text-slate-400">Last year: ${data.previous[hover].toLocaleString()}</div>
        </div>
      )}

      <div className="flex items-center gap-5 mt-2 text-xs">
        <div className="flex items-center gap-2"><span className="w-3 h-0.5 bg-indigo-500 rounded" /> <span className="text-slate-600 dark:text-slate-400">This Year</span></div>
        <div className="flex items-center gap-2"><span className="w-3 border-t-2 border-dashed border-slate-400" /> <span className="text-slate-600 dark:text-slate-400">Last Year</span></div>
      </div>
    </div>
  );
}

// ---------- Donut chart ----------
function DonutChart({ data }) {
  const size = 200, stroke = 28, r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.value, 0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setProgress(1), 50);
    return () => clearTimeout(t);
  }, []);

  let offset = 0;
  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" className="text-slate-100 dark:text-slate-700" strokeWidth={stroke} />
          {data.map((d, i) => {
            const frac = d.value / total;
            const len = c * frac * progress;
            const dasharray = `${len} ${c - len}`;
            const dashoffset = -offset * progress;
            offset += c * frac;
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={stroke}
                strokeDasharray={dasharray}
                strokeDashoffset={dashoffset}
                style={{ transition: "stroke-dasharray 1.2s ease, stroke-dashoffset 1.2s ease" }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{total}%</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Total Sales</div>
        </div>
      </div>
      <ul className="w-full mt-5 space-y-2.5">
        {data.map((d) => (
          <li key={d.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
              <span className="text-slate-700 dark:text-slate-300">{d.name}</span>
            </div>
            <span className="font-semibold text-slate-900 dark:text-white">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Main ----------
export default function AdminDashboard() {
  const [active, setActive] = useState("Dashboard");
  const [dark, setDark] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [range, setRange] = useState("This year");
  const [rangeOpen, setRangeOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  // table state
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const PAGE_SIZE = 5;

  // auto collapse on small screens
  useEffect(() => {
    const onResize = () => setCollapsed(window.innerWidth < 1024);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const arr = ORDERS.filter(o =>
      !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) ||
      o.product.toLowerCase().includes(q) || o.status.toLowerCase().includes(q)
    );
    arr.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return arr;
  }, [search, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => { setPage(1); }, [search, sortKey, sortDir]);

  const toggleSort = (k) => {
    if (sortKey === k) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(k); setSortDir("asc"); }
  };

  const toggleRow = (id) => {
    setSelected(s => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };
  const toggleAllOnPage = () => {
    const allSelected = pageRows.every(r => selected.has(r.id));
    setSelected(s => {
      const n = new Set(s);
      pageRows.forEach(r => allSelected ? n.delete(r.id) : n.add(r.id));
      return n;
    });
  };

  const exportCSV = () => {
    const header = ["Order ID", "Customer", "Product", "Date", "Status", "Amount"];
    const rows = pageRows.map(r => [r.id, r.customer, r.product, r.date, r.status, r.amount]);
    const csv = [header, ...rows]
      .map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-page-${safePage}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const SortArrow = ({ k }) => sortKey !== k ? <span className="opacity-30">↕</span> : <span>{sortDir === "asc" ? "↑" : "↓"}</span>;

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-30 bg-slate-900 text-slate-300 flex flex-col transition-all duration-300 ${collapsed ? "w-[72px]" : "w-[240px]"}`}
        >
          <div className={`flex items-center gap-3 px-5 h-16 border-b border-slate-800 ${collapsed ? "justify-center px-0" : ""}`}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white shrink-0">
              <Icon.Logo className="w-5 h-5" />
            </div>
            {!collapsed && <span className="font-bold text-white text-lg tracking-tight">Nova</span>}
          </div>

          <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
            {NAV.map(item => {
              const ItemIcon = item.icon;
              const isActive = active === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActive(item.key)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition relative ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  } ${collapsed ? "justify-center" : ""}`}
                  title={collapsed ? item.key : undefined}
                >
                  <ItemIcon className="w-5 h-5 shrink-0" />
                  {!collapsed && <span className="flex-1 text-left">{item.key}</span>}
                  {item.badge && !collapsed && (
                    <span className="text-[10px] font-bold bg-violet-500 text-white px-1.5 py-0.5 rounded-md">{item.badge}</span>
                  )}
                  {item.badge && collapsed && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-violet-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className={`border-t border-slate-800 p-3 flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-sm font-semibold shrink-0">
              SK
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">Sara Kim</p>
                <p className="text-xs text-slate-500 truncate">Admin</p>
              </div>
            )}
          </div>
        </aside>

        {/* Main */}
        <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${collapsed ? "ml-[72px]" : "ml-[240px]"}`}>
          {/* Top navbar */}
          <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
            <div className="h-16 px-4 md:px-6 flex items-center gap-3">
              <button
                onClick={() => setCollapsed(c => !c)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <Icon.Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">{active}</h1>

              <div className="flex-1 max-w-md mx-auto hidden md:block">
                <div className="relative">
                  <Icon.Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search anything..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={() => setDark(d => !d)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                  title="Toggle theme"
                >
                  {dark ? <Icon.Sun className="w-5 h-5" /> : <Icon.Moon className="w-5 h-5" />}
                </button>
                <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <Icon.Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">5</span>
                </button>
                <div className="relative">
                  <button
                    onClick={() => setUserOpen(o => !o)}
                    className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-semibold">SK</div>
                    <Icon.Chevron className="w-4 h-4 text-slate-500" />
                  </button>
                  {userOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-30">
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Sara Kim</p>
                        <p className="text-xs text-slate-500">sara@nova.shop</p>
                      </div>
                      {["Profile", "Billing", "Help center", "Sign out"].map(i => (
                        <button key={i} className="w-full text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">{i}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="p-4 md:p-6 space-y-6">
            {/* Header row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, Sara 👋</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Here's what's happening with your store today.</p>
              </div>
              <div className="relative">
                <button
                  onClick={() => setRangeOpen(o => !o)}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500"
                >
                  {range}
                  <Icon.Chevron className="w-4 h-4" />
                </button>
                {rangeOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-20">
                    {Object.keys(REVENUE_RANGES).map(r => (
                      <button
                        key={r}
                        onClick={() => { setRange(r); setRangeOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-sm ${r === range ? "text-indigo-600 font-semibold" : "text-slate-700 dark:text-slate-300"} hover:bg-slate-50 dark:hover:bg-slate-700`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <KpiCard label="Total Revenue" value={48295} prefix="$" trend={12.5} color="bg-indigo-600" IconComp={Icon.Dollar} />
              <KpiCard label="Orders" value={1284} trend={8.2} color="bg-violet-500" IconComp={Icon.Cart} />
              <KpiCard label="Active Customers" value={3492} trend={-2.4} color="bg-pink-500" IconComp={Icon.Users} />
              <KpiCard label="Avg. Order Value" value={86.4} prefix="$" decimals={2} trend={4.1} color="bg-emerald-500" IconComp={Icon.Trend} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-5 border border-slate-100 dark:border-slate-700/50">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Revenue Over Time</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{range}</p>
                  </div>
                </div>
                <LineChart data={REVENUE_RANGES[range]} />
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-5 border border-slate-100 dark:border-slate-700/50">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Sales by Category</h3>
                <DonutChart data={CATEGORIES} />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 overflow-hidden">
              <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-700">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Orders</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{filtered.length} total orders</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="relative">
                    <Icon.Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Filter orders..."
                      className="pl-9 pr-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-transparent focus:border-indigo-500 outline-none transition text-slate-900 dark:text-slate-100 w-48"
                    />
                  </div>
                  <button
                    onClick={exportCSV}
                    className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    <Icon.Download className="w-4 h-4" />
                    Export CSV
                  </button>
                </div>
              </div>

              {selected.size > 0 && (
                <div className="px-5 py-3 bg-indigo-50 dark:bg-indigo-500/10 border-b border-indigo-100 dark:border-indigo-500/20 flex items-center justify-between">
                  <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">{selected.size} selected</span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-500">Mark Shipped</button>
                    <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
                    <button onClick={() => setSelected(new Set())} className="px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800">Clear</button>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50">
                      <th className="px-5 py-3 text-left w-10">
                        <input
                          type="checkbox"
                          checked={pageRows.length > 0 && pageRows.every(r => selected.has(r.id))}
                          onChange={toggleAllOnPage}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                      </th>
                      {[
                        { k: "id", label: "Order ID" },
                        { k: "customer", label: "Customer" },
                        { k: "product", label: "Product" },
                        { k: "date", label: "Date" },
                        { k: "status", label: "Status" },
                        { k: "amount", label: "Amount" },
                      ].map(col => (
                        <th key={col.k} className="px-5 py-3 text-left font-semibold cursor-pointer select-none" onClick={() => toggleSort(col.k)}>
                          <span className="inline-flex items-center gap-1.5 hover:text-indigo-600">
                            {col.label} <SortArrow k={col.k} />
                          </span>
                        </th>
                      ))}
                      <th className="px-5 py-3 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map(row => (
                      <tr key={row.id} className="border-t border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                        <td className="px-5 py-3.5">
                          <input
                            type="checkbox"
                            checked={selected.has(row.id)}
                            onChange={() => toggleRow(row.id)}
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-400">{row.id}</td>
                        <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">{row.customer}</td>
                        <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{row.product}</td>
                        <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{row.date}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${STATUS_STYLES[row.status]}`}>{row.status}</span>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-white">${row.amount.toFixed(2)}</td>
                        <td className="px-5 py-3.5 text-right">
                          <button className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold">View</button>
                        </td>
                      </tr>
                    ))}
                    {pageRows.length === 0 && (
                      <tr><td colSpan={8} className="px-5 py-10 text-center text-slate-500">No orders match your search.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-700">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 text-sm rounded-lg font-medium ${safePage === p ? "bg-indigo-600 text-white" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
