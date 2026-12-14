
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  Plus,
  Search,
  Truck,
  Wallet,
  ShoppingBag,
  X,
  Pencil,
  Trash2,
  Eye,
  Mail,
  Phone,
  MapPin,
  Building2,
  Package,
  ChevronRight,
} from "lucide-react";

const categories = [
  "Fabrics & trims",
  "Bags & accessories",
  "Ready-to-wear",
  "Delivery",
  "Packaging",
  "Other",
];

const initialSuppliers = [
  {
    id: 1,
    name: "Lagos Fabric Mart",
    contact: "Chinedu Okafor",
    category: "Fabrics & trims",
    email: "sales@lagosfabricmart.com",
    phone: "+234 801 234 5678",
    address: "Balogun Market, Lagos Island",
    spent: 2450000,
    orders: 8,
    notes: "Main fabric and Ankara supplier.",
  },
  {
    id: 2,
    name: "Kéme Leatherworks",
    contact: "Kemi Adewale",
    category: "Bags & accessories",
    email: "hello@kemeleatherworks.com",
    phone: "+234 802 345 6789",
    address: "Yaba, Lagos",
    spent: 980000,
    orders: 4,
    notes: "Leather bags and accessories.",
  },
  {
    id: 3,
    name: "Oríré Atelier",
    contact: "Tola Adebayo",
    category: "Ready-to-wear",
    email: "orders@orireatelier.com",
    phone: "+234 803 456 7890",
    address: "Lekki Phase 1, Lagos",
    spent: 1640000,
    orders: 6,
    notes: "Ready-to-wear clothing supplier.",
  },
  {
    id: 4,
    name: "SwiftBox Logistics",
    contact: "Emeka Nnamdi",
    category: "Delivery",
    email: "support@swiftbox.com",
    phone: "+234 804 567 8901",
    address: "Ikeja, Lagos",
    spent: 124000,
    orders: 15,
    notes: "Handles store deliveries.",
  },
];

const emptyForm = {
  name: "",
  contact: "",
  category: "Fabrics & trims",
  email: "",
  phone: "",
  address: "",
  notes: "",
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [editingSupplier, setEditingSupplier] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const totalSpent = suppliers.reduce(
    (total, supplier) => total + supplier.spent,
    0
  );

  const totalOrders = suppliers.reduce(
    (total, supplier) => total + supplier.orders,
    0
  );

  const filteredSuppliers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return suppliers.filter((supplier) => {
      const matchesCategory =
        categoryFilter === "All" ||
        supplier.category === categoryFilter;

      const matchesSearch =
        supplier.name.toLowerCase().includes(query) ||
        supplier.contact.toLowerCase().includes(query) ||
        supplier.email.toLowerCase().includes(query) ||
        supplier.phone.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [suppliers, search, categoryFilter]);

  function openAddForm() {
    setEditingSupplier(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEditForm(supplier) {
    setEditingSupplier(supplier);
    setForm({
      name: supplier.name,
      contact: supplier.contact,
      category: supplier.category,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
      notes: supplier.notes,
    });
    setError("");
    setShowForm(true);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSaveSupplier(e) {
    e.preventDefault();

    const trimmedName = form.name.trim();

    if (!trimmedName) {
      setError("Please enter the supplier's name.");
      return;
    }

    const duplicateEmail = suppliers.some(
      (supplier) =>
        supplier.email.toLowerCase() === form.email.trim().toLowerCase() &&
        supplier.id !== editingSupplier?.id &&
        form.email.trim() !== ""
    );

    if (duplicateEmail) {
      setError("A supplier with this email already exists.");
      return;
    }

    if (editingSupplier) {
      setSuppliers((current) =>
        current.map((supplier) =>
          supplier.id === editingSupplier.id
            ? {
                ...supplier,
                ...form,
                name: trimmedName,
                email: form.email.trim(),
                phone: form.phone.trim(),
              }
            : supplier
        )
      );
    } else {
      const newSupplier = {
        id: Date.now(),
        ...form,
        name: trimmedName,
        email: form.email.trim(),
        phone: form.phone.trim(),
        spent: 0,
        orders: 0,
      };

      setSuppliers((current) => [...current, newSupplier]);
    }

    setShowForm(false);
    setEditingSupplier(null);
    setForm(emptyForm);
    setError("");
  }

  function handleDeleteSupplier() {
    if (!selectedSupplier) return;

    setSuppliers((current) =>
      current.filter((supplier) => supplier.id !== selectedSupplier.id)
    );

    setShowDelete(false);
    setSelectedSupplier(null);
    setShowDetails(false);
  }

  function closeModals() {
    setShowForm(false);
    setShowDetails(false);
    setShowDelete(false);
    setEditingSupplier(null);
    setSelectedSupplier(null);
    setError("");
  }

  return (
    <div className="min-h-screen bg-[#f9f8f6] md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#a875ad]">
              Purchasing management
            </p>
            <h1 className="text-2xl font-semibold text-[#29252b]">
              Suppliers
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage vendors, contact information and purchase relationships.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#a875ad] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#95649a]"
          >
            <Plus size={18} />
            Add supplier
          </button>
        </div>

        {/* Summary cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            icon={<Truck size={20} />}
            title="Total suppliers"
            value={suppliers.length}
            description="Registered vendors"
          />

          <SummaryCard
            icon={<Wallet size={20} />}
            title="Total spent"
            value={formatCurrency(totalSpent)}
            description="Recorded supplier spending"
          />

          <SummaryCard
            icon={<ShoppingBag size={20} />}
            title="Purchase orders"
            value={totalOrders}
            description="Recorded orders"
          />
        </div>

        {/* Supplier list */}
        <section className="overflow-hidden rounded-xl border border-[#eee9ed] bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-semibold text-[#29252b]">
                All suppliers
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                View and manage your supplier records.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
                <Search size={16} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search suppliers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full py-2.5 text-sm outline-none sm:w-52"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#a875ad]"
              >
                <option value="All">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#faf9fa] text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Supplier</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Contact</th>
                  <th className="px-6 py-4 font-medium">Total spent</th>
                  <th className="px-6 py-4 font-medium">Orders</th>
                  <th className="px-6 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredSuppliers.map((supplier) => (
                  <tr
                    key={supplier.id}
                    className="transition hover:bg-[#fcfafc]"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
                          <Building2 size={19} />
                        </div>
                        <div>
                          <p className="font-medium text-[#302b32]">
                            {supplier.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {supplier.contact || "No contact person"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-full bg-[#f7f3f7] px-3 py-1.5 text-xs text-[#8e6693]">
                        {supplier.category}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <p className="text-sm text-gray-700">
                        {supplier.phone || "No phone"}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {supplier.email || "No email"}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-[#302b32]">
                      {formatCurrency(supplier.spent)}
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {supplier.orders}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-1">
                        <ActionButton
                          title="View supplier"
                          onClick={() => {
                            setSelectedSupplier(supplier);
                            setShowDetails(true);
                          }}
                        >
                          <Eye size={17} />
                        </ActionButton>

                        <ActionButton
                          title="Edit supplier"
                          onClick={() => openEditForm(supplier)}
                        >
                          <Pencil size={17} />
                        </ActionButton>

                        <ActionButton
                          title="Delete supplier"
                          onClick={() => {
                            setSelectedSupplier(supplier);
                            setShowDelete(true);
                          }}
                        >
                          <Trash2 size={17} />
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredSuppliers.length === 0 && (
                  <EmptyState />
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile supplier cards */}
          <div className="divide-y divide-gray-100 md:hidden">
            {filteredSuppliers.map((supplier) => (
              <div key={supplier.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
                      <Building2 size={19} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#302b32]">
                        {supplier.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {supplier.category}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedSupplier(supplier);
                      setShowDetails(true);
                    }}
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                    title="View supplier"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-400">Total spent</p>
                    <p className="mt-1 text-sm font-semibold text-[#302b32]">
                      {formatCurrency(supplier.spent)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Orders</p>
                    <p className="mt-1 text-sm font-semibold text-[#302b32]">
                      {supplier.orders}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex gap-2 border-t border-gray-100 pt-3">
                  <button
                    onClick={() => openEditForm(supplier)}
                    className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button
                    onClick={() => {
                      setSelectedSupplier(supplier);
                      setShowDelete(true);
                    }}
                    className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs text-red-600"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}

            {filteredSuppliers.length === 0 && (
              <div className="p-10">
                <EmptyState />
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-500">
            Showing {filteredSuppliers.length} of {suppliers.length} suppliers
          </div>
        </section>
      </main>

      {/* Add / Edit supplier modal */}
      {showForm && (
        <Modal onClose={closeModals}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#29252b]">
                {editingSupplier ? "Edit supplier" : "Add supplier"}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Enter the supplier's business and contact information.
              </p>
            </div>
            <CloseButton onClick={closeModals} />
          </div>

          <form onSubmit={handleSaveSupplier} className="space-y-4">
            <FormField label="Supplier / Business name">
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                required
                placeholder="e.g. Lagos Fabric Mart"
                className="form-input"
              />
            </FormField>

            <FormField label="Contact person">
              <input
                name="contact"
                value={form.contact}
                onChange={handleFormChange}
                placeholder="Enter contact person's name"
                className="form-input"
              />
            </FormField>

            <FormField label="Category">
              <select
                name="category"
                value={form.category}
                onChange={handleFormChange}
                className="form-input bg-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Email address">
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleFormChange}
                  placeholder="supplier@email.com"
                  className="form-input"
                />
              </FormField>

              <FormField label="Phone number">
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleFormChange}
                  placeholder="+234..."
                  className="form-input"
                />
              </FormField>
            </div>

            <FormField label="Business address">
              <input
                name="address"
                value={form.address}
                onChange={handleFormChange}
                placeholder="Enter supplier address"
                className="form-input"
              />
            </FormField>

            <FormField label="Notes">
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleFormChange}
                rows={3}
                placeholder="Additional supplier information..."
                className="form-input resize-none"
              />
            </FormField>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={closeModals}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#a875ad] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#95649a]"
              >
                {editingSupplier ? "Save changes" : "Save supplier"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Supplier details modal */}
      {showDetails && selectedSupplier && (
        <Modal onClose={closeModals}>
          <div className="mb-6 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f6eef7] text-[#a875ad]">
                <Building2 size={23} />
              </div>
              <div>
                <h2 className="font-semibold text-[#29252b]">
                  {selectedSupplier.name}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedSupplier.category}
                </p>
              </div>
            </div>
            <CloseButton onClick={closeModals} />
          </div>

          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#faf8fa] p-4">
              <p className="text-xs text-gray-500">Total spent</p>
              <p className="mt-2 text-lg font-semibold text-[#302b32]">
                {formatCurrency(selectedSupplier.spent)}
              </p>
            </div>
            <div className="rounded-xl bg-[#faf8fa] p-4">
              <p className="text-xs text-gray-500">Purchase orders</p>
              <p className="mt-2 text-lg font-semibold text-[#302b32]">
                {selectedSupplier.orders}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <DetailRow
              icon={<Building2 size={17} />}
              label="Contact person"
              value={selectedSupplier.contact}
            />
            <DetailRow
              icon={<Mail size={17} />}
              label="Email address"
              value={selectedSupplier.email}
            />
            <DetailRow
              icon={<Phone size={17} />}
              label="Phone number"
              value={selectedSupplier.phone}
            />
            <DetailRow
              icon={<MapPin size={17} />}
              label="Business address"
              value={selectedSupplier.address}
            />
            <DetailRow
              icon={<Package size={17} />}
              label="Notes"
              value={selectedSupplier.notes}
            />
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              onClick={() => {
                setShowDetails(false);
                openEditForm(selectedSupplier);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#a875ad] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#95649a]"
            >
              <Pencil size={15} /> Edit supplier
            </button>
          </div>
        </Modal>
      )}

      {/* Delete confirmation */}
      {showDelete && selectedSupplier && (
        <Modal onClose={closeModals}>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <Trash2 size={22} />
            </div>
            <h2 className="text-lg font-semibold text-[#29252b]">
              Delete supplier?
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <strong>{selectedSupplier.name}</strong> from your supplier
              records? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={closeModals}
                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteSupplier}
                className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete supplier
              </button>
            </div>
          </div>
        </Modal>
      )}

      <style jsx global>{`
        .form-input {
          width: 100%;
          border: 1px solid #e5e2df;
          border-radius: 8px;
          padding: 11px 13px;
          font-size: 13px;
          color: #302b32;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-input:focus {
          border-color: #a875ad;
        }

        .form-input::placeholder {
          color: #aaa4aa;
        }
      `}</style>
    </div>
  );
}

function SummaryCard({ icon, title, value, description }) {
  return (
    <div className="rounded-xl border border-[#eee9ed] bg-white p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
        {icon}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="mt-1 text-2xl font-semibold text-[#29252b]">
        {value}
      </h3>
      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function ActionButton({ children, title, onClick }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#a875ad]"
    >
      {children}
    </button>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-[#a875ad]">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 break-words text-sm text-[#302b32]">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-5 shadow-xl sm:p-6">
        {children}
      </div>
    </div>
  );
}

function CloseButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
      aria-label="Close"
    >
      <X size={20} />
    </button>
  );
}

function EmptyState() {
  return (
    <tr>
      <td colSpan={6} className="px-6 py-12 text-center">
        <Truck className="mx-auto mb-3 text-gray-300" size={28} />
        <p className="text-sm font-medium text-gray-600">
          No suppliers found
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Try changing your search or category filter.
        </p>
      </td>
    </tr>
  );
}
