
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

import {
  ScanLine,
  ShoppingBag,
  BarChart3,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  DollarSign,
  FileText,
  Network,
  Package,
  X,
  AlertTriangle,
  Receipt,
  Users,
} from "lucide-react";

// Sample dashboard data
// These values can be connected to your Laravel API later.

const topProducts = [
  {
    name: "Ivory Sculpted Blazer",
    sold: "8 sold today",
    price: "₦78,500",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=100&q=80",
  },
  {
    name: "Mauve Satin Midi",
    sold: "6 sold today",
    price: "₦62,000",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=100&q=80",
  },
  {
    name: "Noir Structured Tote",
    sold: "4 sold today",
    price: "₦54,000",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&q=80",
  },
];

const stockItems = [
  { name: "Mauve Satin Midi", quantity: "4 left" },
  { name: "Noir Structured Tote", quantity: "8 left" },
  { name: "Champagne Silk Shirt", quantity: "2 left" },
  { name: "Ivory Sculpted Blazer", quantity: "6 left" },
  { name: "Classic Black Heels", quantity: "5 left" },
];

function StatCard({ title, value, small, icon }) {
  return (
    <div className="border-b border-[#e5e3e0] p-5 last:border-b-0 sm:border-r xl:border-b-0">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-[#777]">{title}</p>

        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#f5edf5] text-[#a875a9]">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-[22px] font-semibold tracking-[-0.4px]">
        {value}
      </p>

      <p className="mt-1 text-[11px] text-[#789278]">{small}</p>
    </div>
  );
}

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const filteredProducts = topProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredStock = stockItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Close quick action modal with Escape
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setShowQuickActions(false);
        setShowNotifications(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f8f7f5] text-[#171717]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="min-w-0 flex-1">
          {/* TOP BAR */}
          <header className="flex h-[66px] items-center justify-between border-b border-[#e7e5e2] bg-white px-5 lg:px-7">
            {/* SEARCH */}
            <div className="relative w-full max-w-[420px]">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products and stock..."
                aria-label="Search dashboard products and stock"
                className="h-[36px] w-full rounded-md bg-[#f4f3f2] pl-9 pr-9 text-[12px] outline-none transition focus:ring-2 focus:ring-[#b17bb5]/30"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] hover:text-black"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="ml-4 flex items-center gap-3 sm:gap-4">
              {/* STORE */}
              <div className="hidden h-[35px] items-center gap-2 rounded-md border border-[#e5e3e0] bg-white px-4 text-[12px] shadow-sm sm:flex">
                <ShoppingBag size={14} />
                <span>Main Store</span>
              </div>

              {/* NOTIFICATIONS */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowNotifications((prev) => !prev);
                    setShowQuickActions(false);
                  }}
                  aria-label="Notifications"
                  aria-expanded={showNotifications}
                  className="relative flex h-9 w-9 items-center justify-center rounded-md transition hover:bg-[#f4f3f2]"
                >
                  <Bell size={17} strokeWidth={1.7} />

                  <span className="absolute right-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-[#b17bb5]" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-12 z-50 w-[290px] rounded-xl border border-[#e5e3e0] bg-white p-4 shadow-xl">
                    <div className="flex items-center justify-between border-b border-[#eee] pb-3">
                      <h3 className="text-sm font-semibold">
                        Notifications
                      </h3>

                      <button
                        type="button"
                        onClick={() => setShowNotifications(false)}
                        aria-label="Close notifications"
                        className="text-[#888] hover:text-black"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    <div className="space-y-4 pt-4">
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f8edf5] text-[#a875a9]">
                          <AlertTriangle size={16} />
                        </div>

                        <div>
                          <p className="text-xs font-medium">
                            Low stock attention
                          </p>
                          <p className="mt-1 text-[11px] text-[#888]">
                            Some products need restocking.
                          </p>
                          <Link
                            href="/inventory"
                            onClick={() => setShowNotifications(false)}
                            className="mt-2 inline-block text-[11px] font-medium text-[#a875a9]"
                          >
                            View inventory
                          </Link>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f3f5ef] text-[#789278]">
                          <Receipt size={16} />
                        </div>

                        <div>
                          <p className="text-xs font-medium">
                            Sales overview
                          </p>
                          <p className="mt-1 text-[11px] text-[#888]">
                            Review your recent business performance.
                          </p>
                          <Link
                            href="/sales"
                            onClick={() => setShowNotifications(false)}
                            className="mt-2 inline-block text-[11px] font-medium text-[#a875a9]"
                          >
                            View sales
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* QUICK ACTION */}
              <button
                type="button"
                onClick={() => {
                  setShowQuickActions(true);
                  setShowNotifications(false);
                }}
                className="flex h-[35px] items-center gap-2 rounded-md bg-[#b17bb5] px-4 text-[12px] font-medium text-white transition hover:bg-[#a56ca9]"
              >
                <Plus size={15} />
                <span className="hidden sm:block">Quick action</span>
              </button>
            </div>
          </header>

          {/* DASHBOARD CONTENT */}
          <div className="px-5 py-7 lg:px-7">
            {/* GREETING */}
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[1px] text-[#a278a7]">
                  {today}
                </p>

                <h2 className="text-[29px] font-semibold tracking-[-0.8px]">
                  Good day, Amara
                </h2>

                <p className="mt-1 text-[13px] text-[#7d7d7d]">
                  Here&apos;s what&apos;s happening with your boutique today.
                </p>
              </div>

              <Link
                href="/pos"
                className="hidden h-[38px] items-center gap-2 rounded-md bg-[#b17bb5] px-5 text-[12px] font-medium text-white transition hover:bg-[#a56ca9] sm:flex"
              >
                <ScanLine size={15} />
                New sale
              </Link>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-[#e3e1de] bg-white sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Today's sales"
                value="₦684,500"
                small="+18.2%"
                icon={<DollarSign size={16} />}
              />

              <StatCard
                title="Transactions"
                value="24"
                small="+6 today"
                icon={<FileText size={16} />}
              />

              <StatCard
                title="Profit estimate"
                value="₦267,955"
                small="39.1% margin"
                icon={<ArrowUpRight size={16} />}
              />

              <StatCard
                title="Inventory value"
                value="₦18.4m"
                small="1,284 units"
                icon={<Network size={16} />}
              />
            </div>

            {/* SALES + PRODUCTS */}
            <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[1.7fr_1fr]">
              {/* SALES OVERVIEW */}
              <div className="rounded-lg border border-[#e3e1de] bg-white p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-[16px] font-semibold">
                      Sales overview
                    </h3>

                    <p className="mt-1 text-[11px] text-[#858585]">
                      Last 7 days
                    </p>
                  </div>

                  <Link
                    href="/reports"
                    className="flex items-center gap-2 text-[11px] font-medium text-[#555] hover:text-[#a875a9]"
                  >
                    View report
                    <ArrowUpRight size={13} />
                  </Link>
                </div>

                {/* CHART */}
                <div className="mt-6 h-[220px] w-full">
                  <svg
                    viewBox="0 0 700 220"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label="Illustrative sales trend over the last seven days"
                  >
                    {[30, 80, 130, 180].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="700"
                        y2={y}
                        stroke="#eeeeee"
                      />
                    ))}

                    <path
                      d="M0 150 C60 135 80 145 120 115 C170 80 190 125 240 95 C290 65 320 100 360 75 C410 50 430 80 470 60 C520 35 550 70 590 45 C630 25 660 55 700 30 L700 200 L0 200 Z"
                      fill="#b17bb5"
                      opacity="0.08"
                    />

                    <path
                      d="M0 150 C60 135 80 145 120 115 C170 80 190 125 240 95 C290 65 320 100 360 75 C410 50 430 80 470 60 C520 35 550 70 590 45 C630 25 660 55 700 30"
                      fill="none"
                      stroke="#b17bb5"
                      strokeWidth="3"
                    />

                    {[
                      [0, 150],
                      [120, 115],
                      [240, 95],
                      [360, 75],
                      [470, 60],
                      [590, 45],
                      [700, 30],
                    ].map(([cx, cy]) => (
                      <circle
                        key={cx}
                        cx={cx}
                        cy={cy}
                        r="4"
                        fill="#b17bb5"
                      />
                    ))}
                  </svg>
                </div>

                <div className="grid grid-cols-7 text-center text-[10px] text-[#999]">
                  {["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"].map(
                    (day) => (
                      <span key={day}>{day}</span>
                    )
                  )}
                </div>
              </div>

              {/* TOP PRODUCTS */}
              <div className="rounded-lg border border-[#e3e1de] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-[16px] font-semibold">
                      Top products
                    </h3>

                    <p className="mt-1 text-[11px] text-[#858585]">
                      Best sellers today
                    </p>
                  </div>

                  <Link
                    href="/products"
                    className="text-[11px] font-medium text-[#8f6793]"
                  >
                    View all
                  </Link>
                </div>

                <div className="mt-5 space-y-4">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <div
                        key={product.name}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-12 w-12 rounded-md object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-medium">
                            {product.name}
                          </p>

                          <p className="mt-1 text-[10px] text-[#888]">
                            {product.sold}
                          </p>
                        </div>

                        <p className="text-[11px] font-medium">
                          {product.price}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-xs text-[#999]">
                      No matching products found.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* BOTTOM SECTION */}
            <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
              {/* STOCK ATTENTION */}
              <div className="rounded-lg border border-[#e3e1de] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-[16px] font-semibold">
                      Stock attention
                    </h3>

                    <p className="mt-1 text-[11px] text-[#858585]">
                      Products that need attention
                    </p>
                  </div>

                  <Link
                    href="/inventory"
                    className="text-[11px] font-medium text-[#8f6793]"
                  >
                    View inventory
                  </Link>
                </div>

                <div className="mt-5 space-y-3">
                  {filteredStock.length > 0 ? (
                    filteredStock.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-md bg-[#faf9f7] px-3 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
                            <Package size={15} className="text-[#888]" />
                          </div>

                          <p className="text-[12px] font-medium">
                            {item.name}
                          </p>
                        </div>

                        <span className="rounded-full bg-[#f5e8f4] px-2.5 py-1 text-[10px] text-[#9b649f]">
                          {item.quantity}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-xs text-[#999]">
                      No matching stock items found.
                    </p>
                  )}
                </div>
              </div>

              {/* QUICK INSIGHTS */}
              <div className="rounded-lg border border-[#e3e1de] bg-white p-5">
                <div>
                  <h3 className="text-[16px] font-semibold">
                    Quick insights
                  </h3>

                  <p className="mt-1 text-[11px] text-[#858585]">
                    A quick look at your boutique
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-md bg-[#faf9f7] p-4">
                    <p className="text-[10px] text-[#888]">
                      Best category
                    </p>

                    <p className="mt-2 text-[14px] font-semibold">
                      Dresses
                    </p>

                    <p className="mt-1 text-[10px] text-[#789278]">
                      +24% this week
                    </p>
                  </div>

                  <div className="rounded-md bg-[#faf9f7] p-4">
                    <p className="text-[10px] text-[#888]">
                      Average order
                    </p>

                    <p className="mt-2 text-[14px] font-semibold">
                      ₦28,520
                    </p>

                    <p className="mt-1 text-[10px] text-[#789278]">
                      +8.4% this week
                    </p>
                  </div>

                  <div className="rounded-md bg-[#faf9f7] p-4">
                    <p className="text-[10px] text-[#888]">
                      Low stock
                    </p>

                    <p className="mt-2 text-[14px] font-semibold">
                      7 products
                    </p>

                    <p className="mt-1 text-[10px] text-[#9b649f]">
                      Needs attention
                    </p>
                  </div>

                  <div className="rounded-md bg-[#faf9f7] p-4">
                    <p className="text-[10px] text-[#888]">
                      Customers
                    </p>

                    <p className="mt-2 text-[14px] font-semibold">
                      248
                    </p>

                    <p className="mt-1 text-[10px] text-[#789278]">
                      +32 this month
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* QUICK ACTION MODAL */}
      {showQuickActions && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowQuickActions(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-action-title"
            className="w-full max-w-[420px] rounded-2xl border border-[#e5e3e0] bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2
                  id="quick-action-title"
                  className="text-lg font-semibold"
                >
                  Quick actions
                </h2>

                <p className="mt-1 text-xs text-[#888]">
                  Choose what you want to do.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowQuickActions(false)}
                aria-label="Close quick actions"
                className="rounded-lg p-2 text-[#888] hover:bg-[#f4f3f2]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2">
              <Link
                href="/pos"
                onClick={() => setShowQuickActions(false)}
                className="flex items-center gap-3 rounded-lg border border-[#eee] p-4 transition hover:border-[#b17bb5] hover:bg-[#faf6fa]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5edf5] text-[#a875a9]">
                  <ScanLine size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium">New sale</p>
                  <p className="mt-1 text-[11px] text-[#888]">
                    Open the point of sale.
                  </p>
                </div>

                <ArrowUpRight size={16} className="ml-auto text-[#999]" />
              </Link>

              <Link
                href="/products"
                onClick={() => setShowQuickActions(false)}
                className="flex items-center gap-3 rounded-lg border border-[#eee] p-4 transition hover:border-[#b17bb5] hover:bg-[#faf6fa]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5edf5] text-[#a875a9]">
                  <ShoppingBag size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium">Add product</p>
                  <p className="mt-1 text-[11px] text-[#888]">
                    Manage your boutique products.
                  </p>
                </div>

                <ArrowUpRight size={16} className="ml-auto text-[#999]" />
              </Link>

              <Link
                href="/expenses"
                onClick={() => setShowQuickActions(false)}
                className="flex items-center gap-3 rounded-lg border border-[#eee] p-4 transition hover:border-[#b17bb5] hover:bg-[#faf6fa]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5edf5] text-[#a875a9]">
                  <FileText size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium">Record expense</p>
                  <p className="mt-1 text-[11px] text-[#888]">
                    Manage your business expenses.
                  </p>
                </div>

                <ArrowUpRight size={16} className="ml-auto text-[#999]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
