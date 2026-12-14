
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Plus,
  Search,
  MoreHorizontal,
  Wallet,
  TrendingDown,
  Receipt,
  X,
  Pencil,
  Trash2,
  CalendarDays,
  ChevronDown,
  Package,
  Truck,
  Building2,
  Users,
} from "lucide-react";

const today = () => {
  const date = new Date();

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(date.getDate()).padStart(2, "0")}`;
};

const initialExpenses = [
  {
    id: "EXP-0214",
    description: "Fabric supplier — Ankara restock",
    amount: 350000,
    category: "Supplies",
    date: today(),
  },
  {
    id: "EXP-0213",
    description: "Store rent — September",
    amount: 850000,
    category: "Rent",
    date: today(),
  },
  {
    id: "EXP-0212",
    description: "Staff salaries",
    amount: 1240000,
    category: "Payroll",
    date: today(),
  },
  {
    id: "EXP-0211",
    description: "Packaging & gift boxes",
    amount: 64500,
    category: "Supplies",
    date: today(),
  },
  {
    id: "EXP-0210",
    description: "Logistics — Lekki delivery",
    amount: 18000,
    category: "Transport",
    date: today(),
  },
];

const categories = [
  "Supplies",
  "Rent",
  "Payroll",
  "Transport",
  "Utilities",
  "Marketing",
  "Maintenance",
  "Other",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Supplies",
    date: today(),
  });

  // Filter expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesCategory =
        categoryFilter === "All" ||
        expense.category === categoryFilter;

      const matchesSearch =
        expense.description.toLowerCase().includes(search.toLowerCase()) ||
        expense.id.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [expenses, categoryFilter, search]);

  // Calculate current month's expenses
  const currentMonth = today().slice(0, 7);

  const monthlyExpenses = expenses.filter((expense) =>
    expense.date.startsWith(currentMonth)
  );

  const totalExpenses = monthlyExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Calculate largest expense category
  const categoryTotals = expenses.reduce((totals, expense) => {
    totals[expense.category] =
      (totals[expense.category] || 0) + expense.amount;

    return totals;
  }, {});

  const largestCategory = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const largestCategoryPercentage = largestCategory
    ? Math.round(
        (largestCategory[1] /
          expenses.reduce((sum, item) => sum + item.amount, 0)) *
          100
      )
    : 0;

  const averageExpense = expenses.length
    ? expenses.reduce((sum, expense) => sum + expense.amount, 0) /
      expenses.length
    : 0;

  // Open add form
  const openAddModal = () => {
    setEditingExpense(null);

    setForm({
      description: "",
      amount: "",
      category: "Supplies",
      date: today(),
    });

    setShowModal(true);
  };

  // Open edit form
  const openEditModal = (expense) => {
    setEditingExpense(expense);

    setForm({
      description: expense.description,
      amount: String(expense.amount),
      category: expense.category,
      date: expense.date,
    });

    setOpenMenu(null);
    setShowModal(true);
  };

  // Save expense
  const handleSubmit = (e) => {
    e.preventDefault();

    const numericAmount = Number(form.amount);

    if (
      !form.description.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      !form.date
    ) {
      return;
    }

    if (editingExpense) {
      setExpenses((current) =>
        current.map((expense) =>
          expense.id === editingExpense.id
            ? {
                ...expense,
                description: form.description.trim(),
                amount: numericAmount,
                category: form.category,
                date: form.date,
              }
            : expense
        )
      );
    } else {
      const newExpense = {
        id: `EXP-${String(Date.now()).slice(-6)}`,
        description: form.description.trim(),
        amount: numericAmount,
        category: form.category,
        date: form.date,
      };

      setExpenses((current) => [newExpense, ...current]);
    }

    setShowModal(false);
    setEditingExpense(null);
  };

  // Delete expense
  const handleDelete = (expense) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${expense.description}"?`
    );

    if (!confirmed) return;

    setExpenses((current) =>
      current.filter((item) => item.id !== expense.id)
    );

    setOpenMenu(null);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Supplies":
        return <Package size={16} />;
      case "Rent":
        return <Building2 size={16} />;
      case "Payroll":
        return <Users size={16} />;
      case "Transport":
        return <Truck size={16} />;
      default:
        return <Receipt size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f8f6] md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1">
        {/* HEADER */}
        <header className="flex min-h-[72px] flex-wrap items-center gap-4 border-b border-[#dedbd8] bg-[#faf9f7] px-5 py-3 lg:px-7">
          <div className="flex h-[38px] w-full max-w-[415px] items-center rounded-md bg-[#f1f0ee] px-3">
            <Search size={16} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search expenses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button className="flex h-[36px] items-center gap-2 rounded-md border border-[#dedbd8] bg-white px-3 text-sm">
              <Wallet size={15} />
              <span>Main Store</span>
              <ChevronDown size={14} />
            </button>

            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-md p-2 text-gray-700 hover:bg-[#f1f0ee]"
            >
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b27eb6]" />
              <Receipt size={18} />
            </button>

            <button
              onClick={openAddModal}
              className="hidden h-[36px] items-center gap-2 rounded-md bg-[#b27eb6] px-4 text-sm text-white hover:bg-[#9d69a2] sm:flex"
            >
              <Plus size={16} />
              Add expense
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="px-5 py-8 lg:px-7">
          {/* PAGE TITLE */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold text-[#29252b]">
                Expenses
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Track boutique spending and monitor business costs.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="flex items-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm text-white hover:bg-[#9d69a2]"
            >
              <Plus size={16} />
              Add expense
            </button>
          </div>

          {/* SUMMARY CARDS */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <SummaryCard
              icon={<Wallet size={20} />}
              title="Expenses this month"
              value={formatCurrency(totalExpenses)}
              description={`${monthlyExpenses.length} expenses recorded this month`}
            />

            <SummaryCard
              icon={<TrendingDown size={20} />}
              title="Largest category"
              value={largestCategory ? largestCategory[0] : "—"}
              description={
                largestCategory
                  ? `${largestCategoryPercentage}% of all recorded spending`
                  : "No expenses recorded"
              }
            />

            <SummaryCard
              icon={<Receipt size={20} />}
              title="Average expense"
              value={formatCurrency(averageExpense)}
              description={`${expenses.length} total expense records`}
            />
          </div>

          {/* EXPENSE RECORDS */}
          <div className="overflow-hidden rounded-xl border border-[#e5e2df] bg-white">
            {/* TABLE HEADER */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#e5e2df] p-5 md:flex-row md:items-center">
              <div>
                <h2 className="font-semibold text-[#29252b]">
                  Expense records
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  View and manage your boutique expenses.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex h-[38px] items-center gap-2 rounded-md border border-[#dedbd8] px-3">
                  <Search size={15} className="text-gray-400" />

                  <input
                    type="text"
                    placeholder="Search expenses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full text-sm outline-none sm:w-40"
                  />
                </div>

                <div className="relative">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="h-[38px] w-full appearance-none rounded-md border border-[#dedbd8] bg-white px-3 pr-9 text-sm outline-none sm:w-auto"
                  >
                    <option value="All">All categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead className="bg-[#faf9f8] text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">Expense ID</th>
                    <th className="px-5 py-4 font-medium">Description</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Amount</th>
                    <th className="px-5 py-4 font-medium">Category</th>
                    <th className="px-5 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredExpenses.map((expense) => (
                    <tr
                      key={expense.id}
                      className="transition hover:bg-[#fcfafc]"
                    >
                      <td className="px-5 py-5 text-sm font-medium text-[#a875ad]">
                        {expense.id}
                      </td>

                      <td className="px-5 py-5 text-sm font-medium text-[#302b32]">
                        {expense.description}
                      </td>

                      <td className="px-5 py-5 text-sm text-gray-500">
                        {formatDate(expense.date)}
                      </td>

                      <td className="px-5 py-5 text-sm font-semibold text-[#302b32]">
                        {formatCurrency(expense.amount)}
                      </td>

                      <td className="px-5 py-5">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#f6eef7] px-3 py-1.5 text-xs font-medium text-[#95649a]">
                          {getCategoryIcon(expense.category)}
                          {expense.category}
                        </span>
                      </td>

                      <td className="relative px-5 py-5 text-right">
                        <button
                          type="button"
                          title="Expense actions"
                          onClick={() =>
                            setOpenMenu(
                              openMenu === expense.id ? null : expense.id
                            )
                          }
                          className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {openMenu === expense.id && (
                          <div className="absolute right-8 top-14 z-20 w-40 rounded-lg border border-[#e5e2df] bg-white p-1 text-left shadow-lg">
                            <button
                              onClick={() => openEditModal(expense)}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-[#f8f6f5]"
                            >
                              <Pencil size={15} />
                              Edit expense
                            </button>

                            <button
                              onClick={() => handleDelete(expense)}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={15} />
                              Delete expense
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredExpenses.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-14 text-center"
                      >
                        <Receipt
                          size={30}
                          className="mx-auto mb-3 text-gray-300"
                        />

                        <p className="text-sm font-medium text-gray-700">
                          No expenses found
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Try another search or category.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* FOOTER */}
            <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
              Showing {filteredExpenses.length} of {expenses.length} expenses
            </div>
          </div>
        </div>
      </main>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#29252b]">
                  {editingExpense ? "Edit expense" : "Add expense"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {editingExpense
                    ? "Update this expense record."
                    : "Record a new business expense."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description *
                </label>

                <input
                  type="text"
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="e.g. Fabric supplier payment"
                  className="h-11 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-[#a875ad]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Amount (₦) *
                </label>

                <input
                  type="number"
                  required
                  min="1"
                  step="1"
                  value={form.amount}
                  onChange={(e) =>
                    setForm({ ...form, amount: e.target.value })
                  }
                  placeholder="Enter amount"
                  className="h-11 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-[#a875ad]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Category *
                </label>

                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#a875ad]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Expense date *
                </label>

                <div className="relative">
                  <CalendarDays
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="h-11 w-full rounded-md border border-gray-200 pl-10 pr-3 text-sm outline-none focus:border-[#a875ad]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-md border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-md bg-[#a875ad] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#95649a]"
                >
                  {editingExpense ? "Save changes" : "Save expense"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ icon, title, value, description }) {
  return (
    <div className="rounded-xl border border-[#e5e2df] bg-white p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
        {icon}
      </div>

      <p className="text-sm text-gray-500">{title}</p>

      <h3 className="mt-2 text-2xl font-semibold text-[#29252b]">
        {value}
      </h3>

      <p className="mt-2 text-xs text-gray-400">{description}</p>
    </div>
  );
}
