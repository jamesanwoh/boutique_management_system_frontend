
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ShoppingBag,
  Search,
  Bell,
  Plus,
  ChevronDown,
  MoreHorizontal,
  X,
  Receipt,
  Printer,
  Eye,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const initialSales = [
  {
    id: "SALE-0926-1842",
    customer: "Adaeze Nwosu",
    amount: 140500,
    method: "POS",
    status: "Paid",
    date: "2026-12-13",
    time: "09:15 AM",
    items: [
      { name: "Ivory Sculpted Blazer", size: "M", quantity: 1, price: 78500 },
      { name: "Noir Structured Tote", size: "One Size", quantity: 1, price: 62000 },
    ],
  },
  {
    id: "SALE-0926-1841",
    customer: "Walk-in customer",
    amount: 78500,
    method: "Cash",
    status: "Paid",
    date: "2026-12-13",
    time: "10:30 AM",
    items: [
      { name: "Ivory Sculpted Blazer", size: "L", quantity: 1, price: 78500 },
    ],
  },
  {
    id: "SALE-0926-1840",
    customer: "Zainab Bello",
    amount: 108500,
    method: "Transfer",
    status: "Paid",
    date: "2026-12-13",
    time: "11:20 AM",
    items: [
      { name: "Mauve Satin Midi", size: "M", quantity: 1, price: 62000 },
      { name: "Champagne Silk Shirt", size: "S", quantity: 1, price: 46500 },
    ],
  },
  {
    id: "SALE-0926-1839",
    customer: "Chiamaka Obi",
    amount: 62000,
    method: "POS",
    status: "Paid",
    date: "2026-12-13",
    time: "12:05 PM",
    items: [
      { name: "Mauve Satin Midi", size: "L", quantity: 1, price: 62000 },
    ],
  },
  {
    id: "SALE-0926-1838",
    customer: "Walk-in customer",
    amount: 45500,
    method: "Cash",
    status: "Paid",
    date: "2026-12-13",
    time: "01:10 PM",
    items: [
      { name: "Champagne Silk Shirt", size: "M", quantity: 1, price: 45500 },
    ],
  },
];

const money = (amount) =>
  `₦${Number(amount || 0).toLocaleString("en-NG")}`;

export default function SalesPage() {
  const [sales, setSales] = useState(initialSales);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All payments");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);
  const [menuSale, setMenuSale] = useState(null);
  const [success, setSuccess] = useState("");

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const matchesSearch =
        sale.id.toLowerCase().includes(search.toLowerCase()) ||
        sale.customer.toLowerCase().includes(search.toLowerCase());

      const matchesPayment =
        paymentFilter === "All payments" || sale.method === paymentFilter;

      const matchesStatus =
        statusFilter === "All statuses" || sale.status === statusFilter;

      return matchesSearch && matchesPayment && matchesStatus;
    });
  }, [sales, search, paymentFilter, statusFilter]);

  const today = new Date().toLocaleDateString("en-CA");

  const todaySales = sales.filter((sale) => sale.date === today);
  const todayTotal = todaySales.reduce((sum, sale) => sum + sale.amount, 0);
  const totalTransactions = todaySales.length;
  const averageSale =
    totalTransactions > 0 ? todayTotal / totalTransactions : 0;

  const clearFilters = () => {
    setSearch("");
    setPaymentFilter("All payments");
    setStatusFilter("All statuses");
  };

  const printReceipt = (sale) => {
    setSelectedSale(sale);

    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#171717]">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          {/* HEADER */}
          <header className="flex min-h-[72px] flex-wrap items-center gap-4 border-b border-[#dedbd8] bg-[#faf9f7] px-5 py-3 lg:px-7">
            <div className="flex h-[38px] w-full max-w-[415px] items-center rounded-md bg-[#f1f0ee] px-3">
              <Search size={15} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search sales or customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ml-2 w-full bg-transparent text-sm outline-none"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button className="hidden h-[36px] items-center gap-2 rounded-md border border-[#dedbd8] bg-white px-4 text-sm sm:flex">
                <ShoppingBag size={15} />
                Main Store
                <ChevronDown size={15} />
              </button>

              <button className="relative rounded-md p-2">
                <Bell size={18} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b27eb6]" />
              </button>

              <button
                onClick={() => window.location.href = "/pos"}
                className="flex h-[38px] items-center gap-2 rounded-md bg-[#b27eb6] px-4 text-sm text-white hover:bg-[#a56eaa]"
              >
                <Plus size={16} />
                New sale
              </button>
            </div>
          </header>

          {/* CONTENT */}
          <div className="px-5 pb-10 pt-8 lg:px-7">
            <div className="mb-7">
              <h1 className="text-[30px] font-semibold tracking-tight">
                Sales
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Track transactions, payments and customer purchases.
              </p>
            </div>

            {success && (
              <div className="mb-5 flex items-center justify-between rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  {success}
                </span>
                <button onClick={() => setSuccess("")}>
                  <X size={16} />
                </button>
              </div>
            )}

            {/* STATS */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Today's sales</p>
                  <TrendingUp size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{money(todayTotal)}</p>
                <p className="mt-1 text-xs text-gray-400">
                  Total recorded today
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Transactions today</p>
                  <Receipt size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">
                  {totalTransactions}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Completed sale records
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Average sale</p>
                  <ShoppingBag size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">
                  {money(averageSale)}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Average transaction value today
                </p>
              </div>
            </div>

            {/* SALES TABLE */}
            <div className="overflow-hidden rounded-lg border border-[#e5e2df] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e2df] p-4">
                <div className="flex h-[38px] w-full max-w-[355px] items-center rounded-md border border-[#dedbd8] px-3">
                  <Search size={15} className="text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search sale ID or customer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="ml-2 w-full text-sm outline-none"
                  />
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex h-[38px] items-center gap-2 rounded-md border border-[#dedbd8] px-3 text-sm hover:bg-gray-50"
                >
                  Filters
                  <ChevronDown size={14} />
                </button>
              </div>

              {showFilters && (
                <div className="flex flex-wrap items-end gap-4 border-b border-[#e5e2df] bg-[#faf9f7] p-4">
                  <div>
                    <label className="mb-1.5 block text-xs text-gray-500">
                      Payment method
                    </label>
                    <select
                      value={paymentFilter}
                      onChange={(e) => setPaymentFilter(e.target.value)}
                      className="h-9 rounded-md border border-[#dedbd8] bg-white px-3 text-sm"
                    >
                      <option>All payments</option>
                      <option>Cash</option>
                      <option>POS</option>
                      <option>Transfer</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-gray-500">
                      Payment status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="h-9 rounded-md border border-[#dedbd8] bg-white px-3 text-sm"
                    >
                      <option>All statuses</option>
                      <option>Paid</option>
                      <option>Pending</option>
                      <option>Refunded</option>
                    </select>
                  </div>

                  <button
                    onClick={clearFilters}
                    className="h-9 px-2 text-sm text-[#9b649f] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {/* DESKTOP */}
              <div className="hidden overflow-x-auto md:block">
                <div className="grid min-w-[850px] grid-cols-[1.5fr_1.5fr_1fr_1fr_0.9fr_0.5fr] border-b border-[#e5e2df] px-5 py-4 text-xs font-medium text-gray-500">
                  <div>Sale ID</div>
                  <div>Customer</div>
                  <div>Amount</div>
                  <div>Payment</div>
                  <div>Status</div>
                  <div>Action</div>
                </div>

                {filteredSales.map((sale) => (
                  <div
                    key={sale.id}
                    className="grid min-w-[850px] grid-cols-[1.5fr_1.5fr_1fr_1fr_0.9fr_0.5fr] items-center border-b border-[#e5e2df] px-5 py-4 last:border-0 hover:bg-[#fcfbfa]"
                  >
                    <p className="text-sm font-medium">{sale.id}</p>
                    <p className="text-sm text-gray-500">{sale.customer}</p>
                    <p className="text-sm font-medium">{money(sale.amount)}</p>
                    <p className="text-sm text-gray-500">{sale.method}</p>

                    <span className="w-fit rounded-full bg-[#edf4ee] px-2.5 py-1 text-xs text-[#718b75]">
                      {sale.status}
                    </span>

                    <div className="relative">
                      <button
                        onClick={() =>
                          setMenuSale(menuSale === sale.id ? null : sale.id)
                        }
                        className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {menuSale === sale.id && (
                        <div className="absolute right-0 top-9 z-20 w-40 rounded-md border border-[#e5e2df] bg-white py-1 shadow-lg">
                          <button
                            onClick={() => {
                              setSelectedSale(sale);
                              setMenuSale(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50"
                          >
                            <Eye size={15} />
                            View details
                          </button>

                          <button
                            onClick={() => {
                              setMenuSale(null);
                              printReceipt(sale);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50"
                          >
                            <Printer size={15} />
                            Print receipt
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* MOBILE */}
              <div className="md:hidden">
                {filteredSales.map((sale) => (
                  <div
                    key={sale.id}
                    className="border-b border-[#e5e2df] p-4 last:border-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium">{sale.id}</p>
                        <p className="mt-1 text-sm text-gray-500">
                          {sale.customer}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedSale(sale)}
                        className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                      >
                        <Eye size={17} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold">
                          {money(sale.amount)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {sale.method} · {sale.time}
                        </p>
                      </div>

                      <span className="rounded-full bg-[#edf4ee] px-2.5 py-1 text-xs text-[#718b75]">
                        {sale.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {filteredSales.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <Receipt size={30} className="mx-auto text-gray-300" />
                  <p className="mt-3 text-sm font-medium">No sales found</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Try changing your search or filters.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="mt-3 text-sm text-[#9b649f] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              <div className="border-t border-[#e5e2df] px-5 py-3 text-xs text-gray-500">
                Showing {filteredSales.length} of {sales.length} transactions
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* SALE DETAILS MODAL */}
      {selectedSale && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-[500px] overflow-y-auto rounded-xl bg-white shadow-xl print:shadow-none">
            <div className="flex items-center justify-between border-b border-[#e5e2df] p-5 print:hidden">
              <div>
                <h2 className="text-lg font-semibold">Sale details</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedSale.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedSale(null)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold tracking-widest">
                  ATELIER
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Boutique sales receipt
                </p>
              </div>

              <div className="my-5 border-y border-dashed border-gray-300 py-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Sale ID</span>
                  <span>{selectedSale.id}</span>
                </div>
                <div className="mt-2 flex justify-between gap-3">
                  <span className="text-gray-500">Customer</span>
                  <span>{selectedSale.customer}</span>
                </div>
                <div className="mt-2 flex justify-between gap-3">
                  <span className="text-gray-500">Date</span>
                  <span>{selectedSale.date}</span>
                </div>
                <div className="mt-2 flex justify-between gap-3">
                  <span className="text-gray-500">Payment</span>
                  <span>{selectedSale.method}</span>
                </div>
              </div>

              <p className="mb-3 text-sm font-semibold">Items purchased</p>

              <div className="space-y-3">
                {selectedSale.items.map((item, index) => (
                  <div key={index} className="flex justify-between gap-3 text-sm">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>
                    <p>{money(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-between border-t border-dashed border-gray-300 pt-4 text-base font-semibold">
                <span>Total</span>
                <span>{money(selectedSale.amount)}</span>
              </div>

              <p className="mt-4 text-center text-xs text-green-700">
                {selectedSale.status}
              </p>

              <div className="mt-6 flex gap-3 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm text-white"
                >
                  <Printer size={16} />
                  Print receipt
                </button>
                <button
                  onClick={() => setSelectedSale(null)}
                  className="rounded-md border border-[#dedbd8] px-4 py-2.5 text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
