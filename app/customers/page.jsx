
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

import {
  ShoppingBag,
  Search,
  Bell,
  Plus,
  ChevronDown,
  MoreHorizontal,
  User,
  X,
  Eye,
  Pencil,
  Trash2,
  Phone,
  Mail,
  ShoppingBag as PurchaseIcon,
  Users,
  UserPlus,
  TrendingUp,
} from "lucide-react";

const initialCustomers = [
  {
    id: 1,
    name: "Adaeze Nwosu",
    phone: "0803 456 7821",
    email: "adaeze@example.com",
    purchases: 8,
    spent: 540500,
    type: "Returning",
    joined: "2026-08-12",
  },
  {
    id: 2,
    name: "Zainab Bello",
    phone: "0812 345 6721",
    email: "zainab@example.com",
    purchases: 6,
    spent: 425000,
    type: "Returning",
    joined: "2026-09-03",
  },
  {
    id: 3,
    name: "Chiamaka Obi",
    phone: "0806 234 8912",
    email: "chiamaka@example.com",
    purchases: 5,
    spent: 312500,
    type: "Returning",
    joined: "2026-09-18",
  },
  {
    id: 4,
    name: "David Okoro",
    phone: "0901 234 5678",
    email: "david@example.com",
    purchases: 4,
    spent: 268000,
    type: "Returning",
    joined: "2026-10-05",
  },
  {
    id: 5,
    name: "Fatima Yusuf",
    phone: "0814 567 9012",
    email: "fatima@example.com",
    purchases: 1,
    spent: 185500,
    type: "New",
    joined: "2026-12-02",
  },
];

const formatMoney = (amount) =>
  `₦${Number(amount || 0).toLocaleString("en-NG")}`;

export default function CustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchMatch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search) ||
        customer.email.toLowerCase().includes(search.toLowerCase());

      const filterMatch =
        filter === "All" || customer.type === filter;

      return searchMatch && filterMatch;
    });
  }, [customers, search, filter]);

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const returningCustomers = customers.filter(
    (customer) => customer.purchases > 1
  ).length;

  const returningPercentage = customers.length
    ? Math.round((returningCustomers / customers.length) * 100)
    : 0;

  const openAddForm = () => {
    setEditingCustomer(null);
    setForm({ name: "", phone: "", email: "" });
    setShowForm(true);
  };

  const openEditForm = (customer) => {
    setEditingCustomer(customer);
    setForm({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
    });
    setShowForm(true);
    setOpenMenu(null);
    setSelectedCustomer(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      return;
    }

    const duplicatePhone = customers.some(
      (customer) =>
        customer.phone.replace(/\s/g, "") ===
          form.phone.replace(/\s/g, "") &&
        customer.id !== editingCustomer?.id
    );

    if (duplicatePhone) {
      alert("A customer with this phone number already exists.");
      return;
    }

    if (editingCustomer) {
      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === editingCustomer.id
            ? { ...customer, ...form }
            : customer
        )
      );
    } else {
      const newCustomer = {
        id: Date.now(),
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        purchases: 0,
        spent: 0,
        type: "New",
        joined: new Date().toISOString().split("T")[0],
      };

      setCustomers((previous) => [newCustomer, ...previous]);
    }

    setShowForm(false);
    setForm({ name: "", phone: "", email: "" });
    setEditingCustomer(null);
  };

  const deleteCustomer = (customer) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customer.name}?`
    );

    if (!confirmed) return;

    setCustomers((previous) =>
      previous.filter((item) => item.id !== customer.id)
    );

    setOpenMenu(null);
    setSelectedCustomer(null);
  };

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#171717]">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          {/* HEADER */}
          <header className="flex min-h-[72px] flex-wrap items-center gap-4 border-b border-[#dedbd8] bg-[#faf9f7] px-5 py-3 lg:px-7">
            <div className="flex h-[38px] w-full max-w-[415px] items-center rounded-md bg-[#f1f0ee] px-3">
              <Search size={16} className="shrink-0 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customers..."
                className="ml-2 w-full bg-transparent text-sm outline-none"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button className="flex h-[36px] items-center gap-2 rounded-md border border-[#dedbd8] bg-white px-3 text-sm">
                <ShoppingBag size={15} />
                <span>Main Store</span>
                <ChevronDown size={14} />
              </button>

              <button
                type="button"
                className="relative rounded-md p-2 text-gray-700 hover:bg-[#f1f0ee]"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b27eb6]" />
              </button>

              <button
                onClick={openAddForm}
                className="hidden h-[36px] items-center gap-2 rounded-md bg-[#b27eb6] px-4 text-sm text-white hover:bg-[#9d69a2] sm:flex"
              >
                <Plus size={16} />
                Add customer
              </button>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <div className="px-5 py-8 lg:px-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold">Customers</h1>
                <p className="mt-2 text-sm text-gray-500">
                  Manage customer profiles and purchase history.
                </p>
              </div>

              <button
                onClick={openAddForm}
                className="flex items-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm text-white hover:bg-[#9d69a2] sm:hidden"
              >
                <Plus size={16} />
                Add customer
              </button>
            </div>

            {/* STATS */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total customers</p>
                  <Users size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">
                  {customers.length}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Customer profiles in this list
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Returning customers</p>
                  <TrendingUp size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">
                  {returningPercentage}%
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Customers with more than one purchase
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5 sm:col-span-2 xl:col-span-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total customer spending</p>
                  <PurchaseIcon size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">
                  {formatMoney(totalSpent)}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Combined spending in this sample list
                </p>
              </div>
            </div>

            {/* CUSTOMER TABLE */}
            <div className="overflow-hidden rounded-lg border border-[#e5e2df] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e2df] p-4">
                <div>
                  <h2 className="text-sm font-semibold">All customers</h2>
                  <p className="mt-1 text-xs text-gray-500">
                    {filteredCustomers.length} customer
                    {filteredCustomers.length === 1 ? "" : "s"} found
                  </p>
                </div>

                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                  <div className="flex h-[36px] min-w-[180px] flex-1 items-center rounded-md border border-[#dedbd8] px-3 sm:w-[230px]">
                    <Search size={15} className="text-gray-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search customers..."
                      className="ml-2 w-full text-sm outline-none"
                    />
                  </div>

                  <div className="relative">
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="h-[36px] appearance-none rounded-md border border-[#dedbd8] bg-white py-1 pl-3 pr-9 text-sm outline-none"
                    >
                      <option value="All">All customers</option>
                      <option value="New">New customers</option>
                      <option value="Returning">Returning</option>
                    </select>
                    <ChevronDown
                      size={14}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                  </div>
                </div>
              </div>

              {/* DESKTOP TABLE */}
              <div className="hidden overflow-x-auto md:block">
                <div className="min-w-[760px]">
                  <div className="grid grid-cols-[2fr_1.4fr_0.8fr_1.1fr_0.6fr] border-b border-[#e5e2df] bg-[#fcfbfa] px-5 py-4 text-xs font-medium uppercase tracking-wide text-gray-500">
                    <div>Customer</div>
                    <div>Phone</div>
                    <div>Purchases</div>
                    <div>Total spent</div>
                    <div className="text-right">Action</div>
                  </div>

                  {filteredCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className="grid grid-cols-[2fr_1.4fr_0.8fr_1.1fr_0.6fr] items-center border-b border-[#e5e2df] px-5 py-4 last:border-0 hover:bg-[#fcfbfa]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1eaf2]">
                          <User size={17} className="text-[#9d69a2]" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {customer.name}
                          </p>
                          <p className="mt-1 truncate text-xs text-gray-400">
                            {customer.email || "No email provided"}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-gray-500">
                        {customer.phone}
                      </p>

                      <p className="text-sm">{customer.purchases}</p>

                      <p className="text-sm font-medium">
                        {formatMoney(customer.spent)}
                      </p>

                      <div className="relative flex justify-end">
                        <button
                          onClick={() =>
                            setOpenMenu(
                              openMenu === customer.id ? null : customer.id
                            )
                          }
                          className="rounded-md p-2 text-gray-500 hover:bg-[#f1f0ee]"
                          aria-label={`Actions for ${customer.name}`}
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        {openMenu === customer.id && (
                          <div className="absolute right-0 top-10 z-20 w-40 rounded-md border border-[#e5e2df] bg-white p-1 shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedCustomer(customer);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-[#f8f6f5]"
                            >
                              <Eye size={15} />
                              View details
                            </button>
                            <button
                              onClick={() => openEditForm(customer)}
                              className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-[#f8f6f5]"
                            >
                              <Pencil size={15} />
                              Edit customer
                            </button>
                            <button
                              onClick={() => deleteCustomer(customer)}
                              className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={15} />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {filteredCustomers.length === 0 && (
                    <div className="px-5 py-12 text-center">
                      <Users
                        size={30}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="text-sm font-medium">No customers found</p>
                      <p className="mt-1 text-xs text-gray-400">
                        Try another search or change the filter.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* MOBILE CUSTOMER CARDS */}
              <div className="divide-y divide-[#e5e2df] md:hidden">
                {filteredCustomers.map((customer) => (
                  <div key={customer.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1eaf2]">
                          <User size={17} className="text-[#9d69a2]" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {customer.name}
                          </p>
                          <p className="mt-1 truncate text-xs text-gray-500">
                            {customer.phone}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="rounded-md p-2 text-gray-500 hover:bg-[#f1f0ee]"
                        aria-label={`View ${customer.name}`}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-gray-400">Purchases</p>
                        <p className="mt-1 text-sm">{customer.purchases}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Total spent</p>
                        <p className="mt-1 text-sm font-medium">
                          {formatMoney(customer.spent)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredCustomers.length === 0 && (
                  <div className="px-5 py-12 text-center">
                    <p className="text-sm font-medium">No customers found</p>
                    <p className="mt-1 text-xs text-gray-400">
                      Try another search or change the filter.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ADD / EDIT CUSTOMER MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  {editingCustomer ? "Edit customer" : "Add new customer"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the customer's contact information.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Full name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter customer's full name"
                  className="h-11 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Phone number *
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="e.g. 0803 123 4567"
                  className="h-11 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Email address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="customer@example.com"
                  className="h-11 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#eeeae7] pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-[#dedbd8] px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#b27eb6] px-5 py-2 text-sm text-white hover:bg-[#9d69a2]"
                >
                  {editingCustomer ? "Save changes" : "Add customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOMER DETAILS MODAL */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f1eaf2]">
                  <User size={21} className="text-[#9d69a2]" />
                </div>
                <div>
                  <h2 className="font-semibold">
                    {selectedCustomer.name}
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Customer profile
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Phone number</p>
                  <p className="mt-1 text-sm">
                    {selectedCustomer.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Email address</p>
                  <p className="mt-1 text-sm">
                    {selectedCustomer.email || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <PurchaseIcon size={17} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Total purchases</p>
                  <p className="mt-1 text-sm">
                    {selectedCustomer.purchases}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-[#faf8fa] p-4">
                <p className="text-xs text-gray-500">Total spent</p>
                <p className="mt-1 text-xl font-semibold">
                  {formatMoney(selectedCustomer.spent)}
                </p>
              </div>

              <div className="flex justify-between border-t border-[#eeeae7] pt-4 text-sm">
                <span className="text-gray-500">Customer since</span>
                <span>{selectedCustomer.joined}</span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => openEditForm(selectedCustomer)}
                className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm text-white hover:bg-[#9d69a2]"
              >
                <Pencil size={15} />
                Edit customer
              </button>
              <button
                onClick={() => deleteCustomer(selectedCustomer)}
                className="flex items-center justify-center gap-2 rounded-md border border-red-200 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
