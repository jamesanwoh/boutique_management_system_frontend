
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  Search,
  Bell,
  Download,
  TrendingUp,
  Package,
  Boxes,
  CreditCard,
  ChartNoAxesColumn,
  RotateCcw,
  ShoppingBag,
  ChevronDown,
  FileBarChart,
  CalendarDays,
  ArrowUpRight,
  Wallet,
} from "lucide-react";

// Demo dates are relative to today so the date filters remain useful.
const dateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const salesData = [
  {
    id: "SALE-1842",
    customer: "Adaeze Nwosu",
    branch: "Victoria Island",
    date: dateOffset(0),
    payment: "POS",
    amount: 140500,
    cost: 78000,
    discount: 0,
    items: [
      { name: "Ivory Sculpted Blazer", quantity: 1, revenue: 78500 },
      { name: "Champagne Silk Shirt", quantity: 1, revenue: 62000 },
    ],
  },
  {
    id: "SALE-1841",
    customer: "Walk-in Customer",
    branch: "Victoria Island",
    date: dateOffset(0),
    payment: "Cash",
    amount: 78500,
    cost: 39000,
    discount: 0,
    items: [
      { name: "Ivory Sculpted Blazer", quantity: 1, revenue: 78500 },
    ],
  },
  {
    id: "SALE-1840",
    customer: "Zainab Bello",
    branch: "Lekki Phase 1",
    date: dateOffset(-1),
    payment: "Transfer",
    amount: 108500,
    cost: 58000,
    discount: 5000,
    items: [
      { name: "Mauve Satin Midi", quantity: 1, revenue: 62000 },
      { name: "Classic Black Heels", quantity: 1, revenue: 46500 },
    ],
  },
  {
    id: "SALE-1839",
    customer: "Chiamaka Obi",
    branch: "Victoria Island",
    date: dateOffset(-2),
    payment: "POS",
    amount: 125000,
    cost: 65000,
    discount: 0,
    items: [
      { name: "Noir Structured Tote", quantity: 1, revenue: 125000 },
    ],
  },
  {
    id: "SALE-1838",
    customer: "Fatima Yusuf",
    branch: "Lekki Phase 1",
    date: dateOffset(-3),
    payment: "Cash",
    amount: 62000,
    cost: 31000,
    discount: 0,
    items: [
      { name: "Mauve Satin Midi", quantity: 1, revenue: 62000 },
    ],
  },
  {
    id: "SALE-1837",
    customer: "David Okoro",
    branch: "Victoria Island",
    date: dateOffset(-5),
    payment: "Transfer",
    amount: 78500,
    cost: 39000,
    discount: 0,
    items: [
      { name: "Ivory Sculpted Blazer", quantity: 1, revenue: 78500 },
    ],
  },
  {
    id: "SALE-1836",
    customer: "Walk-in Customer",
    branch: "Lekki Phase 1",
    date: dateOffset(-8),
    payment: "POS",
    amount: 93000,
    cost: 48000,
    discount: 0,
    items: [
      { name: "Classic Black Heels", quantity: 2, revenue: 93000 },
    ],
  },
  {
    id: "SALE-1835",
    customer: "Adaeze Nwosu",
    branch: "Victoria Island",
    date: dateOffset(-12),
    payment: "Cash",
    amount: 125000,
    cost: 65000,
    discount: 0,
    items: [
      { name: "Noir Structured Tote", quantity: 1, revenue: 125000 },
    ],
  },
  {
    id: "SALE-1834",
    customer: "Zainab Bello",
    branch: "Victoria Island",
    date: dateOffset(-18),
    payment: "Transfer",
    amount: 62000,
    cost: 31000,
    discount: 0,
    items: [
      { name: "Mauve Satin Midi", quantity: 1, revenue: 62000 },
    ],
  },
];

const expensesData = [
  {
    description: "Ankara restock",
    category: "Supplies",
    amount: 350000,
    date: dateOffset(-2),
    branch: "Victoria Island",
  },
  {
    description: "Store rent",
    category: "Rent",
    amount: 850000,
    date: dateOffset(-5),
    branch: "Victoria Island",
  },
  {
    description: "Staff salaries",
    category: "Payroll",
    amount: 1240000,
    date: dateOffset(-7),
    branch: "Victoria Island",
  },
  {
    description: "Packaging and gift boxes",
    category: "Supplies",
    amount: 64500,
    date: dateOffset(-3),
    branch: "Lekki Phase 1",
  },
  {
    description: "Delivery logistics",
    category: "Transport",
    amount: 18000,
    date: dateOffset(-1),
    branch: "Lekki Phase 1",
  },
];

const inventoryData = [
  {
    name: "Ivory Sculpted Blazer",
    category: "Clothing",
    branch: "Victoria Island",
    quantity: 12,
    cost: 39000,
    retail: 78500,
  },
  {
    name: "Mauve Satin Midi",
    category: "Clothing",
    branch: "Victoria Island",
    quantity: 8,
    cost: 31000,
    retail: 62000,
  },
  {
    name: "Noir Structured Tote",
    category: "Accessories",
    branch: "Victoria Island",
    quantity: 15,
    cost: 65000,
    retail: 125000,
  },
  {
    name: "Champagne Silk Shirt",
    category: "Clothing",
    branch: "Lekki Phase 1",
    quantity: 10,
    cost: 28000,
    retail: 45500,
  },
  {
    name: "Classic Black Heels",
    category: "Footwear",
    branch: "Lekki Phase 1",
    quantity: 6,
    cost: 24000,
    retail: 46500,
  },
];

const returnsData = [
  {
    id: "RET-001",
    product: "Mauve Satin Midi",
    reason: "Size exchange",
    amount: 62000,
    date: dateOffset(-2),
    branch: "Victoria Island",
    status: "Exchanged",
  },
  {
    id: "RET-002",
    product: "Classic Black Heels",
    reason: "Customer changed mind",
    amount: 46500,
    date: dateOffset(-8),
    branch: "Lekki Phase 1",
    status: "Refunded",
  },
];

const reportCards = [
  {
    id: "sales",
    title: "Sales report",
    description: "Revenue, discounts and transaction trends",
    icon: TrendingUp,
  },
  {
    id: "products",
    title: "Product sales",
    description: "Top products, quantities and categories",
    icon: Package,
  },
  {
    id: "inventory",
    title: "Inventory valuation",
    description: "Stock cost and retail value by branch",
    icon: Boxes,
  },
  {
    id: "payments",
    title: "Payment report",
    description: "Cash, POS and transfer breakdown",
    icon: CreditCard,
  },
  {
    id: "profit",
    title: "Profit summary",
    description: "Gross profit and recorded expenses",
    icon: ChartNoAxesColumn,
  },
  {
    id: "returns",
    title: "Returns report",
    description: "Returns, reasons and refund records",
    icon: RotateCcw,
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("sales");
  const [period, setPeriod] = useState("30");
  const [branchFilter, setBranchFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredSales = useMemo(() => {
    const today = new Date();
    const start = new Date(today);

    if (period === "7") {
      start.setDate(today.getDate() - 6);
    } else if (period === "30") {
      start.setDate(today.getDate() - 29);
    } else if (period === "month") {
      start.setDate(1);
    } else {
      start.setFullYear(2000, 0, 1);
    }

    const startDate = start.toISOString().slice(0, 10);
    const todayDate = today.toISOString().slice(0, 10);

    return salesData.filter((sale) => {
      const matchesDate =
        sale.date >= startDate && sale.date <= todayDate;

      const matchesBranch =
        branchFilter === "All" || sale.branch === branchFilter;

      return matchesDate && matchesBranch;
    });
  }, [period, branchFilter]);

  const filteredExpenses = useMemo(() => {
    const today = new Date();
    const start = new Date(today);

    if (period === "7") {
      start.setDate(today.getDate() - 6);
    } else if (period === "30") {
      start.setDate(today.getDate() - 29);
    } else if (period === "month") {
      start.setDate(1);
    } else {
      start.setFullYear(2000, 0, 1);
    }

    const startDate = start.toISOString().slice(0, 10);
    const todayDate = today.toISOString().slice(0, 10);

    return expensesData.filter((expense) => {
      const matchesDate =
        expense.date >= startDate && expense.date <= todayDate;

      const matchesBranch =
        branchFilter === "All" || expense.branch === branchFilter;

      return matchesDate && matchesBranch;
    });
  }, [period, branchFilter]);

  const totalRevenue = filteredSales.reduce(
    (total, sale) => total + sale.amount,
    0
  );

  const totalDiscount = filteredSales.reduce(
    (total, sale) => total + sale.discount,
    0
  );

  const totalTransactions = filteredSales.length;

  const averageSale =
    totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  const grossProfit = filteredSales.reduce(
    (total, sale) => total + sale.amount - sale.cost,
    0
  );

  const totalExpenses = filteredExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const netAfterExpenses = grossProfit - totalExpenses;

  const paymentTotals = ["Cash", "POS", "Transfer"].map((method) => ({
    method,
    amount: filteredSales
      .filter((sale) => sale.payment === method)
      .reduce((total, sale) => total + sale.amount, 0),
  }));

  const totalPayments = paymentTotals.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const productTotals = {};

  filteredSales.forEach((sale) => {
    sale.items.forEach((item) => {
      if (!productTotals[item.name]) {
        productTotals[item.name] = {
          name: item.name,
          quantity: 0,
          revenue: 0,
        };
      }

      productTotals[item.name].quantity += item.quantity;
      productTotals[item.name].revenue += item.revenue;
    });
  });

  const topProducts = Object.values(productTotals).sort(
    (a, b) => b.revenue - a.revenue
  );

  const filteredInventory = inventoryData.filter(
    (item) =>
      branchFilter === "All" || item.branch === branchFilter
  );

  const inventoryCostValue = filteredInventory.reduce(
    (total, item) => total + item.quantity * item.cost,
    0
  );

  const inventoryRetailValue = filteredInventory.reduce(
    (total, item) => total + item.quantity * item.retail,
    0
  );

  const filteredReturns = returnsData.filter(
    (item) =>
      branchFilter === "All" || item.branch === branchFilter
  );

  const visibleReportCards = reportCards.filter((report) =>
    report.title.toLowerCase().includes(search.toLowerCase()) ||
    report.description.toLowerCase().includes(search.toLowerCase())
  );

  const activeReport = reportCards.find(
    (report) => report.id === selectedReport
  );

  const reportRows = useMemo(() => {
    switch (selectedReport) {
      case "sales":
        return filteredSales.map((sale) => ({
          "Sale ID": sale.id,
          Customer: sale.customer,
          Branch: sale.branch,
          Date: sale.date,
          Payment: sale.payment,
          Amount: formatCurrency(sale.amount),
        }));

      case "products":
        return topProducts.map((product) => ({
          Product: product.name,
          "Units sold": product.quantity,
          Revenue: formatCurrency(product.revenue),
        }));

      case "inventory":
        return filteredInventory.map((item) => ({
          Product: item.name,
          Branch: item.branch,
          Category: item.category,
          Quantity: item.quantity,
          "Cost value": formatCurrency(item.quantity * item.cost),
          "Retail value": formatCurrency(item.quantity * item.retail),
        }));

      case "payments":
        return paymentTotals.map((payment) => ({
          Method: payment.method,
          Amount: formatCurrency(payment.amount),
          Share:
            totalPayments > 0
              ? `${((payment.amount / totalPayments) * 100).toFixed(1)}%`
              : "0%",
        }));

      case "profit":
        return [
          {
            Description: "Sales revenue",
            Amount: formatCurrency(totalRevenue),
          },
          {
            Description: "Product cost",
            Amount: formatCurrency(totalRevenue - grossProfit),
          },
          {
            Description: "Gross profit",
            Amount: formatCurrency(grossProfit),
          },
          {
            Description: "Recorded expenses",
            Amount: formatCurrency(totalExpenses),
          },
          {
            Description: "Profit after expenses",
            Amount: formatCurrency(netAfterExpenses),
          },
        ];

      case "returns":
        return filteredReturns.map((item) => ({
          "Return ID": item.id,
          Product: item.product,
          Reason: item.reason,
          Branch: item.branch,
          Date: item.date,
          Amount: formatCurrency(item.amount),
          Status: item.status,
        }));

      default:
        return [];
    }
  }, [
    selectedReport,
    filteredSales,
    topProducts,
    filteredInventory,
    paymentTotals,
    totalPayments,
    totalRevenue,
    grossProfit,
    totalExpenses,
    netAfterExpenses,
    filteredReturns,
  ]);

  function exportReport() {
    if (reportRows.length === 0) {
      alert("There is no report data to export.");
      return;
    }

    const headers = Object.keys(reportRows[0]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...reportRows.map((row) =>
        headers.map((header) => escapeCSV(row[header])).join(",")
      ),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${selectedReport}-report.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#f9f8f6] md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#a875ad]">
              Business analytics
            </p>
            <h1 className="text-2xl font-semibold text-[#29252b]">
              Reports
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Understand sales, stock, payments and profitability.
            </p>
          </div>

          <button
            onClick={exportReport}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#a875ad] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#95649a]"
          >
            <Download size={17} />
            Export current report
          </button>
        </header>

        {/* Filters */}
        <section className="mb-8 flex flex-col gap-3 rounded-xl border border-[#eee9ed] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-[#302b32]">
            <CalendarDays size={18} className="text-[#a875ad]" />
            Report filters
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#a875ad]"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="month">This month</option>
              <option value="all">All available dates</option>
            </select>

            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#a875ad]"
            >
              <option value="All">All branches</option>
              <option value="Victoria Island">Victoria Island</option>
              <option value="Lekki Phase 1">Lekki Phase 1</option>
              <option value="Ikeja City Mall">Ikeja City Mall</option>
            </select>
          </div>
        </section>

        {/* Key figures */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={<Wallet size={20} />}
            title="Total revenue"
            value={formatCurrency(totalRevenue)}
            description="From recorded sales"
          />

          <MetricCard
            icon={<ShoppingBag size={20} />}
            title="Transactions"
            value={totalTransactions}
            description="Completed demo sales"
          />

          <MetricCard
            icon={<TrendingUp size={20} />}
            title="Average sale"
            value={formatCurrency(averageSale)}
            description="Revenue per transaction"
          />

          <MetricCard
            icon={<ChartNoAxesColumn size={20} />}
            title="Gross profit"
            value={formatCurrency(grossProfit)}
            description="Revenue less product cost"
          />
        </section>

        {/* Report selection */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="font-semibold text-[#29252b]">
              Report categories
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Select a report to view its detailed figures.
            </p>
          </div>

          <div className="mb-4 flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3">
            <Search size={16} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search report categories..."
              className="w-full py-3 text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleReportCards.map((report) => {
              const Icon = report.icon;
              const isSelected = selectedReport === report.id;

              return (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`rounded-xl border p-5 text-left transition ${
                    isSelected
                      ? "border-[#b27eb6] bg-[#fbf7fc] shadow-sm"
                      : "border-[#eee9ed] bg-white hover:border-[#d7c3d9]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
                      <Icon size={20} />
                    </div>
                    {isSelected && (
                      <span className="rounded-full bg-[#f0e5f1] px-3 py-1 text-xs font-medium text-[#95649a]">
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-semibold text-[#302b32]">
                    {report.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    {report.description}
                  </p>

                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#a875ad]">
                    View report <ArrowUpRight size={15} />
                  </div>
                </button>
              );
            })}
          </div>

          {visibleReportCards.length === 0 && (
            <div className="rounded-xl border border-[#eee9ed] bg-white p-8 text-center text-sm text-gray-500">
              No report categories match your search.
            </div>
          )}
        </section>

        {/* Selected report details */}
        <section className="mb-8 overflow-hidden rounded-xl border border-[#eee9ed] bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
                <FileBarChart size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-[#29252b]">
                  {activeReport?.title}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Detailed report data
                </p>
              </div>
            </div>

            <button
              onClick={exportReport}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
            >
              <Download size={15} />
              Download CSV
            </button>
          </div>

          {/* Sales report summary */}
          {selectedReport === "sales" && (
            <div className="grid grid-cols-1 gap-4 border-b border-gray-100 p-5 sm:grid-cols-3">
              <SmallMetric
                label="Revenue"
                value={formatCurrency(totalRevenue)}
              />
              <SmallMetric
                label="Discounts"
                value={formatCurrency(totalDiscount)}
              />
              <SmallMetric
                label="Average transaction"
                value={formatCurrency(averageSale)}
              />
            </div>
          )}

          {/* Product sales summary */}
          {selectedReport === "products" && (
            <div className="border-b border-gray-100 p-5">
              <SmallMetric
                label="Total units sold"
                value={topProducts.reduce(
                  (total, product) => total + product.quantity,
                  0
                )}
              />
            </div>
          )}

          {/* Inventory summary */}
          {selectedReport === "inventory" && (
            <div className="grid grid-cols-1 gap-4 border-b border-gray-100 p-5 sm:grid-cols-3">
              <SmallMetric
                label="Stock units"
                value={filteredInventory.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              />
              <SmallMetric
                label="Cost valuation"
                value={formatCurrency(inventoryCostValue)}
              />
              <SmallMetric
                label="Retail valuation"
                value={formatCurrency(inventoryRetailValue)}
              />
            </div>
          )}

          {/* Payment breakdown */}
          {selectedReport === "payments" && (
            <div className="space-y-5 border-b border-gray-100 p-5">
              {paymentTotals.map((payment) => {
                const percentage =
                  totalPayments > 0
                    ? (payment.amount / totalPayments) * 100
                    : 0;

                return (
                  <div key={payment.method}>
                    <div className="mb-2 flex justify-between gap-3 text-sm">
                      <span className="text-gray-600">
                        {payment.method}
                      </span>
                      <span className="font-semibold text-[#302b32]">
                        {formatCurrency(payment.amount)}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#f1edf1]">
                      <div
                        className="h-full rounded-full bg-[#b27eb6]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Profit summary */}
          {selectedReport === "profit" && (
            <div className="grid grid-cols-1 gap-4 border-b border-gray-100 p-5 sm:grid-cols-3">
              <SmallMetric
                label="Gross profit"
                value={formatCurrency(grossProfit)}
              />
              <SmallMetric
                label="Recorded expenses"
                value={formatCurrency(totalExpenses)}
              />
              <SmallMetric
                label="Profit after expenses"
                value={formatCurrency(netAfterExpenses)}
              />
            </div>
          )}

          {/* Returns summary */}
          {selectedReport === "returns" && (
            <div className="grid grid-cols-1 gap-4 border-b border-gray-100 p-5 sm:grid-cols-2">
              <SmallMetric
                label="Return records"
                value={filteredReturns.length}
              />
              <SmallMetric
                label="Recorded return value"
                value={formatCurrency(
                  filteredReturns.reduce(
                    (total, item) => total + item.amount,
                    0
                  )
                )}
              />
            </div>
          )}

          {/* Report table */}
          <div className="overflow-x-auto">
            {reportRows.length > 0 ? (
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-[#faf9fa] text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    {Object.keys(reportRows[0]).map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 font-medium"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {reportRows.map((row, index) => (
                    <tr key={index} className="hover:bg-[#fcfafc]">
                      {Object.values(row).map((value, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="px-5 py-4 text-sm text-gray-600"
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-12 text-center">
                <FileBarChart
                  size={30}
                  className="mx-auto mb-3 text-gray-300"
                />
                <p className="text-sm font-medium text-gray-600">
                  No report data available
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Try another date range or branch.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400">
            {reportRows.length} records displayed
          </div>
        </section>

        {/* Expense overview */}
        <section className="rounded-xl border border-[#eee9ed] bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-[#29252b]">
                Expense overview
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Recorded business expenses for the selected period.
              </p>
            </div>
            <Wallet size={20} className="text-[#a875ad]" />
          </div>

          <div className="mb-5 rounded-lg bg-[#faf8fa] p-4">
            <p className="text-xs text-gray-500">
              Total recorded expenses
            </p>
            <p className="mt-2 text-2xl font-semibold text-[#29252b]">
              {formatCurrency(totalExpenses)}
            </p>
          </div>

          <div className="space-y-4">
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense, index) => (
                <div
                  key={`${expense.description}-${index}`}
                  className="flex flex-col justify-between gap-2 border-b border-gray-100 pb-3 last:border-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-[#302b32]">
                      {expense.description}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {expense.category} · {expense.branch} ·{" "}
                      {formatDate(expense.date)}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#302b32]">
                    {formatCurrency(expense.amount)}
                  </p>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-sm text-gray-500">
                No expenses recorded for this selection.
              </p>
            )}
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-gray-400">
          ATELIER Reports · Demonstration data
        </p>
      </main>
    </div>
  );
}

function MetricCard({ icon, title, value, description }) {
  return (
    <div className="rounded-xl border border-[#eee9ed] bg-white p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
        {icon}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="mt-1 text-xl font-semibold text-[#29252b]">
        {value}
      </h3>
      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function SmallMetric({ label, value }) {
  return (
    <div className="rounded-lg bg-[#faf8fa] p-4">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-2 text-lg font-semibold text-[#302b32]">
        {value}
      </p>
    </div>
  );
}
