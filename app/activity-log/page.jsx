
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Search,
  Bell,
  Activity,
  Package,
  ShoppingCart,
  Users,
  Wallet,
  Boxes,
  Settings,
  ChevronDown,
  Eye,
  Clock,
} from "lucide-react";

const activities = [
  {
    id: 1,
    user: "Amara Okafor",
    initials: "AO",
    action: "Added a new product",
    description: "Added Ivory Blazer to the product catalogue.",
    category: "Products",
    icon: Package,
    date: "2026-12-14",
    time: "09:42 AM",
    branch: "Victoria Island",
    details: "Product: Ivory Blazer | SKU: ATL-001 | Price: ₦78,500",
  },
  {
    id: 2,
    user: "Chidi Eze",
    initials: "CE",
    action: "Completed a sale",
    description: "Recorded a customer sale.",
    category: "Sales",
    icon: ShoppingCart,
    date: "2026-12-14",
    time: "09:18 AM",
    branch: "Victoria Island",
    details: "Sale ID: SALE-1842 | Amount: ₦140,500 | Payment: POS",
  },
  {
    id: 3,
    user: "Ngozi Obi",
    initials: "NO",
    action: "Updated inventory",
    description: "Adjusted stock for Champagne Shirt.",
    category: "Inventory",
    icon: Boxes,
    date: "2026-12-13",
    time: "04:35 PM",
    branch: "Lekki Phase 1",
    details: "Product: Champagne Shirt | Size: M | Adjustment: +5 units",
  },
  {
    id: 4,
    user: "Amara Okafor",
    initials: "AO",
    action: "Added a new staff member",
    description: "Added a new employee to the store.",
    category: "Staff",
    icon: Users,
    date: "2026-12-13",
    time: "02:10 PM",
    branch: "Victoria Island",
    details: "New staff member: Tunde Bakare | Role: Inventory Staff",
  },
  {
    id: 5,
    user: "Chidi Eze",
    initials: "CE",
    action: "Recorded an expense",
    description: "Added a store operating expense.",
    category: "Expenses",
    icon: Wallet,
    date: "2026-12-12",
    time: "11:25 AM",
    branch: "Victoria Island",
    details: "Description: Packaging materials | Amount: ₦64,500",
  },
  {
    id: 6,
    user: "Amara Okafor",
    initials: "AO",
    action: "Updated store settings",
    description: "Changed store configuration.",
    category: "Settings",
    icon: Settings,
    date: "2026-12-12",
    time: "10:05 AM",
    branch: "Victoria Island",
    details: "Updated store preferences.",
  },
];

const categories = [
  "All Activities",
  "Products",
  "Sales",
  "Inventory",
  "Staff",
  "Expenses",
  "Settings",
];

export default function ActivityLogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Activities");
  const [selectedActivity, setSelectedActivity] = useState(null);

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchesSearch =
        item.user.toLowerCase().includes(search.toLowerCase()) ||
        item.action.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.branch.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Activities" ||
        item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const todayCount = activities.filter(
    (item) => item.date === "2026-12-14"
  ).length;

  return (
    <div className="min-h-screen bg-[#f9f8f6] md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-xs text-[#999]">
              Store Management / More
            </p>

            <h1 className="text-2xl font-semibold text-[#252525]">
              Activity Log
            </h1>

            <p className="mt-1 text-sm text-[#888]">
              Track important activities across your store.
            </p>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e2df] bg-white text-[#555] hover:bg-[#f3f0ee]"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            title="Total Activities"
            value={activities.length}
            icon={Activity}
          />

          <SummaryCard
            title="Today's Activities"
            value={todayCount}
            icon={Clock}
          />

          <SummaryCard
            title="Team Members"
            value={new Set(activities.map((item) => item.user)).size}
            icon={Users}
          />
        </div>

        {/* FILTERS */}
        <section className="mb-5 rounded-xl border border-[#e5e2df] bg-white p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search activities, staff or branch..."
                className="h-11 w-full rounded-lg border border-[#e5e2df] bg-white pl-10 pr-3 text-sm outline-none focus:border-[#b27eb6]"
              />
            </div>

            <div className="relative lg:w-52">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-11 w-full appearance-none rounded-lg border border-[#e5e2df] bg-white px-3 pr-9 text-sm text-[#555] outline-none focus:border-[#b27eb6]"
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"
              />
            </div>
          </div>
        </section>

        {/* ACTIVITY LIST */}
        <section className="overflow-hidden rounded-xl border border-[#e5e2df] bg-white">
          <div className="flex items-center justify-between border-b border-[#eee] px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-[#333]">
                Recent Activities
              </h2>
              <p className="mt-1 text-xs text-[#999]">
                {filteredActivities.length} activities found
              </p>
            </div>

            <span className="rounded-full bg-[#f4edf4] px-3 py-1 text-[11px] font-medium text-[#9b6a9e]">
              Demo records
            </span>
          </div>

          {filteredActivities.length > 0 ? (
            <div className="divide-y divide-[#f0eeec]">
              {filteredActivities.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#fcfbfa] sm:flex-row sm:items-center"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4edf4] text-[#a274a5]">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-[#333]">
                          {item.action}
                        </p>

                        <span className="rounded-full bg-[#f5f3f1] px-2 py-1 text-[10px] text-[#888]">
                          {item.category}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#777]">
                        {item.description}
                      </p>

                      <p className="mt-2 text-xs text-[#999]">
                        By {item.user} · {item.branch}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="text-left sm:text-right">
                        <p className="text-xs font-medium text-[#555]">
                          {item.time}
                        </p>
                        <p className="mt-1 text-[11px] text-[#999]">
                          {item.date}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedActivity(item)}
                        className="flex items-center gap-1.5 text-xs font-medium text-[#a274a5] hover:text-[#805184]"
                      >
                        <Eye size={14} />
                        Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <Activity
                size={30}
                className="mx-auto mb-3 text-[#ccc]"
              />
              <p className="text-sm font-medium text-[#555]">
                No activities found
              </p>
              <p className="mt-1 text-xs text-[#999]">
                Try another search or category.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* ACTIVITY DETAILS MODAL */}
      {selectedActivity && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedActivity(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-[#e5e2df] bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#292929]">
                Activity Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="text-sm text-[#888] hover:text-[#333]"
              >
                Close
              </button>
            </div>

            <div className="space-y-4">
              <DetailRow
                label="Action"
                value={selectedActivity.action}
              />
              <DetailRow
                label="Staff member"
                value={selectedActivity.user}
              />
              <DetailRow
                label="Category"
                value={selectedActivity.category}
              />
              <DetailRow
                label="Branch"
                value={selectedActivity.branch}
              />
              <DetailRow
                label="Date"
                value={selectedActivity.date}
              />
              <DetailRow
                label="Time"
                value={selectedActivity.time}
              />

              <div className="rounded-lg bg-[#f8f6f5] p-4">
                <p className="mb-2 text-xs font-semibold text-[#777]">
                  Description
                </p>
                <p className="text-sm leading-6 text-[#444]">
                  {selectedActivity.details}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedActivity(null)}
              className="mt-6 w-full rounded-lg bg-[#b27eb6] py-3 text-sm font-medium text-white hover:bg-[#9d68a2]"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-[#e5e2df] bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-[#999]">{title}</p>
        <Icon size={18} className="text-[#b27eb6]" />
      </div>

      <p className="mt-3 text-2xl font-semibold text-[#292929]">
        {value}
      </p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#f0eeec] pb-3">
      <p className="text-xs text-[#999]">{label}</p>
      <p className="max-w-[65%] text-right text-xs font-medium text-[#444]">
        {value}
      </p>
    </div>
  );
}
