
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  Plus,
  Search,
  MapPin,
  Users,
  Wallet,
  X,
  Pencil,
  Trash2,
  Eye,
  Building2,
  Phone,
  Mail,
  UserRound,
  Store,
} from "lucide-react";

const initialBranches = [
  {
    id: 1,
    name: "Victoria Island",
    type: "Main Store",
    address: "Victoria Island, Lagos",
    manager: "Amara Okafor",
    email: "victoria@atelier.com",
    phone: "+234 801 234 5678",
    sales: 482500,
    staff: 12,
    status: "Active",
  },
  {
    id: 2,
    name: "Lekki Phase 1",
    type: "Branch",
    address: "Lekki Phase 1, Lagos",
    manager: "Chidi Eze",
    email: "lekki@atelier.com",
    phone: "+234 802 345 6789",
    sales: 198000,
    staff: 4,
    status: "Active",
  },
  {
    id: 3,
    name: "Ikeja City Mall",
    type: "Branch",
    address: "Ikeja City Mall, Lagos",
    manager: "Not assigned",
    email: "",
    phone: "",
    sales: 0,
    staff: 0,
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  type: "Branch",
  address: "",
  manager: "",
  email: "",
  phone: "",
  status: "Active",
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export default function BranchesPage() {
  const [branches, setBranches] = useState(initialBranches);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [editingBranch, setEditingBranch] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const totalSales = branches.reduce(
    (total, branch) => total + branch.sales,
    0
  );

  const totalStaff = branches.reduce(
    (total, branch) => total + branch.staff,
    0
  );

  const activeBranches = branches.filter(
    (branch) => branch.status === "Active"
  ).length;

  const filteredBranches = useMemo(() => {
    const query = search.toLowerCase().trim();

    return branches.filter((branch) => {
      const matchesStatus =
        statusFilter === "All" || branch.status === statusFilter;

      const matchesSearch =
        branch.name.toLowerCase().includes(query) ||
        branch.address.toLowerCase().includes(query) ||
        branch.manager.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [branches, search, statusFilter]);

  function openAddForm() {
    setEditingBranch(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEditForm(branch) {
    setEditingBranch(branch);

    setForm({
      name: branch.name,
      type: branch.type,
      address: branch.address,
      manager: branch.manager === "Not assigned" ? "" : branch.manager,
      email: branch.email,
      phone: branch.phone,
      status: branch.status,
    });

    setError("");
    setShowForm(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSaveBranch(e) {
    e.preventDefault();

    const branchName = form.name.trim();

    if (!branchName) {
      setError("Please enter a branch name.");
      return;
    }

    const duplicate = branches.some(
      (branch) =>
        branch.name.toLowerCase() === branchName.toLowerCase() &&
        branch.id !== editingBranch?.id
    );

    if (duplicate) {
      setError("A branch with this name already exists.");
      return;
    }

    if (editingBranch?.type === "Main Store" && form.type !== "Main Store") {
      setError("The main store type cannot be changed in this demo.");
      return;
    }

    if (
      form.type === "Main Store" &&
      branches.some(
        (branch) =>
          branch.type === "Main Store" &&
          branch.id !== editingBranch?.id
      )
    ) {
      setError("Only one main store can be registered.");
      return;
    }

    const branchData = {
      ...form,
      name: branchName,
      manager: form.manager.trim() || "Not assigned",
      address: form.address.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    if (editingBranch) {
      setBranches((current) =>
        current.map((branch) =>
          branch.id === editingBranch.id
            ? { ...branch, ...branchData }
            : branch
        )
      );
    } else {
      setBranches((current) => [
        ...current,
        {
          id: Date.now(),
          ...branchData,
          sales: 0,
          staff: 0,
        },
      ]);
    }

    setShowForm(false);
    setEditingBranch(null);
    setForm(emptyForm);
    setError("");
  }

  function handleDeleteBranch() {
    if (!selectedBranch) return;

    if (selectedBranch.type === "Main Store") {
      setError("The main store cannot be deleted.");
      return;
    }

    setBranches((current) =>
      current.filter((branch) => branch.id !== selectedBranch.id)
    );

    closeModals();
  }

  function closeModals() {
    setShowForm(false);
    setShowDetails(false);
    setShowDelete(false);
    setEditingBranch(null);
    setSelectedBranch(null);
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
              Business locations
            </p>

            <h1 className="text-2xl font-semibold text-[#29252b]">
              Branches
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your boutique locations and branch performance.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#a875ad] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#95649a]"
          >
            <Plus size={18} />
            Add branch
          </button>
        </div>

        {/* Summary cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            icon={<MapPin size={20} />}
            title="Total branches"
            value={branches.length}
            description="Registered locations"
          />

          <SummaryCard
            icon={<Store size={20} />}
            title="Active branches"
            value={activeBranches}
            description="Currently operating"
          />

          <SummaryCard
            icon={<Wallet size={20} />}
            title="Recorded sales"
            value={formatCurrency(totalSales)}
            description="Combined branch figures"
          />

          <SummaryCard
            icon={<Users size={20} />}
            title="Total staff"
            value={totalStaff}
            description="Across all locations"
          />
        </div>

        {/* Branch performance */}
        <section className="mb-8 rounded-xl border border-[#eee9ed] bg-white p-5">
          <div className="mb-5">
            <h2 className="font-semibold text-[#29252b]">
              Branch overview
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Compare recorded sales across your locations.
            </p>
          </div>

          <div className="space-y-5">
            {branches.map((branch) => {
              const percentage =
                totalSales > 0
                  ? (branch.sales / totalSales) * 100
                  : 0;

              return (
                <div key={branch.id}>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-[#302b32]">
                        {branch.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {branch.type}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-[#302b32]">
                      {formatCurrency(branch.sales)}
                    </p>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#f1edf1]">
                    <div
                      className="h-full rounded-full bg-[#b27eb6] transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Branch table */}
        <section className="overflow-hidden rounded-xl border border-[#eee9ed] bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center">
            <div>
              <h2 className="font-semibold text-[#29252b]">
                All branches
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Manage your boutique locations.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3">
                <Search size={16} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search branches..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full py-2.5 text-sm outline-none sm:w-48"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-[#a875ad]"
              >
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#faf9fa] text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Branch</th>
                  <th className="px-6 py-4 font-medium">Manager</th>
                  <th className="px-6 py-4 font-medium">Sales</th>
                  <th className="px-6 py-4 font-medium">Staff</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredBranches.map((branch) => (
                  <tr
                    key={branch.id}
                    className="transition hover:bg-[#fcfafc]"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f6eef7] text-[#a875ad]">
                          <Building2 size={19} />
                        </div>
                        <div>
                          <p className="font-medium text-[#302b32]">
                            {branch.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {branch.type}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {branch.manager}
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-[#302b32]">
                      {formatCurrency(branch.sales)}
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {branch.staff}
                    </td>

                    <td className="px-6 py-5">
                      <StatusBadge status={branch.status} />
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-1">
                        <ActionButton
                          title="View branch"
                          onClick={() => {
                            setSelectedBranch(branch);
                            setShowDetails(true);
                          }}
                        >
                          <Eye size={17} />
                        </ActionButton>

                        <ActionButton
                          title="Edit branch"
                          onClick={() => openEditForm(branch)}
                        >
                          <Pencil size={17} />
                        </ActionButton>

                        <ActionButton
                          title="Delete branch"
                          onClick={() => {
                            setSelectedBranch(branch);
                            setShowDelete(true);
                          }}
                        >
                          <Trash2 size={17} />
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredBranches.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <MapPin className="mx-auto mb-3 text-gray-300" size={28} />
                      <p className="text-sm font-medium text-gray-600">
                        No branches found
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Try another search or status filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-500">
            Showing {filteredBranches.length} of {branches.length} branches
          </div>
        </section>
      </main>

      {/* Add / Edit modal */}
      {showForm && (
        <Modal onClose={closeModals}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#29252b]">
                {editingBranch ? "Edit branch" : "Add branch"}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Enter the branch's business information.
              </p>
            </div>
            <CloseButton onClick={closeModals} />
          </div>

          <form onSubmit={handleSaveBranch} className="space-y-4">
            <FormField label="Branch name">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="e.g. Lekki Phase 1"
                className="form-input"
              />
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Branch type">
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  disabled={editingBranch?.type === "Main Store"}
                  className="form-input bg-white disabled:bg-gray-100"
                >
                  <option value="Main Store">Main Store</option>
                  <option value="Branch">Branch</option>
                </select>
              </FormField>

              <FormField label="Status">
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="form-input bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </FormField>
            </div>

            <FormField label="Branch address">
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter full address"
                className="form-input"
              />
            </FormField>

            <FormField label="Branch manager">
              <input
                name="manager"
                value={form.manager}
                onChange={handleChange}
                placeholder="Enter manager's name"
                className="form-input"
              />
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Branch email">
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="branch@atelier.com"
                  className="form-input"
                />
              </FormField>

              <FormField label="Phone number">
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+234..."
                  className="form-input"
                />
              </FormField>
            </div>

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
                {editingBranch ? "Save changes" : "Save branch"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Branch details */}
      {showDetails && selectedBranch && (
        <Modal onClose={closeModals}>
          <div className="mb-6 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f6eef7] text-[#a875ad]">
                <Store size={23} />
              </div>
              <div>
                <h2 className="font-semibold text-[#29252b]">
                  {selectedBranch.name}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedBranch.type}
                </p>
              </div>
            </div>
            <CloseButton onClick={closeModals} />
          </div>

          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm text-gray-500">Branch status</span>
            <StatusBadge status={selectedBranch.status} />
          </div>

          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#faf8fa] p-4">
              <p className="text-xs text-gray-500">Recorded sales</p>
              <p className="mt-2 text-lg font-semibold text-[#302b32]">
                {formatCurrency(selectedBranch.sales)}
              </p>
            </div>
            <div className="rounded-xl bg-[#faf8fa] p-4">
              <p className="text-xs text-gray-500">Staff members</p>
              <p className="mt-2 text-lg font-semibold text-[#302b32]">
                {selectedBranch.staff}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <DetailRow
              icon={<MapPin size={17} />}
              label="Address"
              value={selectedBranch.address}
            />
            <DetailRow
              icon={<UserRound size={17} />}
              label="Branch manager"
              value={selectedBranch.manager}
            />
            <DetailRow
              icon={<Mail size={17} />}
              label="Email"
              value={selectedBranch.email}
            />
            <DetailRow
              icon={<Phone size={17} />}
              label="Phone"
              value={selectedBranch.phone}
            />
          </div>

          <div className="mt-6 flex justify-end border-t border-gray-100 pt-4">
            <button
              onClick={() => {
                setShowDetails(false);
                openEditForm(selectedBranch);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#a875ad] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#95649a]"
            >
              <Pencil size={15} /> Edit branch
            </button>
          </div>
        </Modal>
      )}

      {/* Delete confirmation */}
      {showDelete && selectedBranch && (
        <Modal onClose={closeModals}>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <Trash2 size={22} />
            </div>

            <h2 className="text-lg font-semibold text-[#29252b]">
              Delete branch?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <strong>{selectedBranch.name}</strong>?
              This action cannot be undone.
            </p>

            {selectedBranch.type === "Main Store" && (
              <p className="mt-3 text-sm text-red-600">
                The main store cannot be deleted.
              </p>
            )}

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={closeModals}
                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteBranch}
                disabled={selectedBranch.type === "Main Store"}
                className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Delete branch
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

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        status === "Active"
          ? "bg-green-50 text-green-700"
          : "bg-gray-100 text-gray-500"
      }`}
    >
      {status}
    </span>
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
