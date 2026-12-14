
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Plus,
  Search,
  MoreHorizontal,
  Users,
  UserRound,
  UserCheck,
  X,
  Pencil,
  Trash2,
  Eye,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

const initialStaff = [
  {
    id: 1,
    name: "Amara Okafor",
    email: "amara@atelier.com",
    phone: "0803 456 7821",
    role: "Owner",
    branch: "Victoria Island",
    status: "Active",
  },
  {
    id: 2,
    name: "Chidi Eze",
    email: "chidi@atelier.com",
    phone: "0812 345 6721",
    role: "Manager",
    branch: "Victoria Island",
    status: "Active",
  },
  {
    id: 3,
    name: "Ngozi Obi",
    email: "ngozi@atelier.com",
    phone: "0806 234 8912",
    role: "Sales Staff",
    branch: "Lekki Phase 1",
    status: "Active",
  },
  {
    id: 4,
    name: "Tunde Bakare",
    email: "tunde@atelier.com",
    phone: "0901 234 5678",
    role: "Inventory Staff",
    branch: "Victoria Island",
    status: "On leave",
  },
];

const roles = [
  "Owner",
  "Manager",
  "Sales Staff",
  "Inventory Staff",
];

const branches = [
  "Victoria Island",
  "Lekki Phase 1",
  "Ikeja City Mall",
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "Sales Staff",
  branch: "Victoria Island",
  status: "Active",
};

export default function StaffPage() {
  const [staff, setStaff] = useState(initialStaff);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [form, setForm] = useState(emptyForm);

  // STAFF SUMMARY
  const activeStaff = staff.filter(
    (member) => member.status === "Active"
  ).length;

  const onLeaveStaff = staff.filter(
    (member) => member.status === "On leave"
  ).length;

  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const searchMatch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase()) ||
        member.phone.includes(search) ||
        member.branch.toLowerCase().includes(search.toLowerCase());

      const roleMatch =
        roleFilter === "All" || member.role === roleFilter;

      const statusMatch =
        statusFilter === "All" || member.status === statusFilter;

      return searchMatch && roleMatch && statusMatch;
    });
  }, [staff, search, roleFilter, statusFilter]);

  // OPEN ADD FORM
  const openAddModal = () => {
    setEditingStaff(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // OPEN EDIT FORM
  const openEditModal = (member) => {
    setEditingStaff(member);

    setForm({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role,
      branch: member.branch,
      status: member.status,
    });

    setOpenMenu(null);
    setSelectedStaff(null);
    setShowModal(true);
  };

  // SAVE STAFF
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      return;
    }

    const duplicateEmail = staff.some(
      (member) =>
        member.email.toLowerCase() === form.email.trim().toLowerCase() &&
        member.id !== editingStaff?.id
    );

    if (duplicateEmail) {
      alert("A staff member with this email already exists.");
      return;
    }

    if (editingStaff) {
      setStaff((current) =>
        current.map((member) =>
          member.id === editingStaff.id
            ? {
                ...member,
                ...form,
                name: form.name.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
              }
            : member
        )
      );
    } else {
      const newMember = {
        id: Date.now(),
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      };

      setStaff((current) => [newMember, ...current]);
    }

    setShowModal(false);
    setEditingStaff(null);
    setForm(emptyForm);
  };

  // DELETE STAFF
  const handleDelete = (member) => {
    if (member.role === "Owner") {
      alert("The owner account cannot be deleted from this page.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to remove ${member.name} from the staff list?`
    );

    if (!confirmed) return;

    setStaff((current) =>
      current.filter((item) => item.id !== member.id)
    );

    setOpenMenu(null);
    setSelectedStaff(null);
  };

  // STATUS BADGE
  const statusStyle = (status) => {
    if (status === "Active") {
      return "bg-green-50 text-green-700";
    }

    if (status === "On leave") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-gray-100 text-gray-600";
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
              placeholder="Search staff..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-2 w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button className="flex h-[36px] items-center gap-2 rounded-md border border-[#dedbd8] bg-white px-3 text-sm">
              <Building2 size={15} />
              <span>Main Store</span>
              <ChevronDown size={14} />
            </button>

            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-md p-2 text-gray-700 hover:bg-[#f1f0ee]"
            >
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b27eb6]" />
              <UserRound size={18} />
            </button>

            <button
              onClick={openAddModal}
              className="hidden h-[36px] items-center gap-2 rounded-md bg-[#b27eb6] px-4 text-sm text-white hover:bg-[#9d69a2] sm:flex"
            >
              <Plus size={16} />
              Add staff
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <div className="px-5 py-8 lg:px-7">
          {/* PAGE TITLE */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold text-[#29252b]">
                Staff
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Manage your team, roles and branch assignments.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="flex items-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm text-white hover:bg-[#9d69a2] sm:hidden"
            >
              <Plus size={16} />
              Add staff
            </button>
          </div>

          {/* SUMMARY CARDS */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <SummaryCard
              icon={<Users size={20} />}
              title="Total staff"
              value={staff.length}
              description="Registered team members"
            />

            <SummaryCard
              icon={<UserCheck size={20} />}
              title="Active staff"
              value={activeStaff}
              description="Currently active"
            />

            <SummaryCard
              icon={<UserRound size={20} />}
              title="On leave"
              value={onLeaveStaff}
              description="Currently on leave"
            />
          </div>

          {/* STAFF TABLE */}
          <div className="overflow-hidden rounded-xl border border-[#e5e2df] bg-white">
            {/* TOOLBAR */}
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center">
              <div>
                <h2 className="font-semibold text-[#29252b]">
                  All staff
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Manage your team members and assignments.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex h-[38px] items-center gap-2 rounded-md border border-gray-200 px-3">
                  <Search size={15} className="text-gray-400" />

                  <input
                    type="text"
                    placeholder="Search staff..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full text-sm outline-none sm:w-40"
                  />
                </div>

                <div className="relative">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="h-[38px] appearance-none rounded-md border border-gray-200 bg-white px-3 pr-9 text-sm outline-none"
                  >
                    <option value="All">All roles</option>
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                </div>

                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-[38px] appearance-none rounded-md border border-gray-200 bg-white px-3 pr-9 text-sm outline-none"
                  >
                    <option value="All">All statuses</option>
                    <option value="Active">Active</option>
                    <option value="On leave">On leave</option>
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
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#faf9f8] text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">Staff member</th>
                    <th className="px-5 py-4 font-medium">Role</th>
                    <th className="px-5 py-4 font-medium">Branch</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredStaff.map((member) => (
                    <tr
                      key={member.id}
                      className="transition hover:bg-[#fcfafc]"
                    >
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6eef7] text-xs font-semibold text-[#95649a]">
                            {member.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)}
                          </div>

                          <div>
                            <p className="text-sm font-medium text-[#302b32]">
                              {member.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {member.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-5 text-sm text-gray-500">
                        {member.role}
                      </td>

                      <td className="px-5 py-5 text-sm text-gray-500">
                        {member.branch}
                      </td>

                      <td className="px-5 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyle(
                            member.status
                          )}`}
                        >
                          {member.status}
                        </span>
                      </td>

                      <td className="relative px-5 py-5 text-right">
                        <button
                          type="button"
                          title={`Actions for ${member.name}`}
                          onClick={() =>
                            setOpenMenu(
                              openMenu === member.id ? null : member.id
                            )
                          }
                          className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {openMenu === member.id && (
                          <div className="absolute right-8 top-14 z-20 w-44 rounded-lg border border-[#e5e2df] bg-white p-1 text-left shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedStaff(member);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-[#f8f6f5]"
                            >
                              <Eye size={15} />
                              View details
                            </button>

                            <button
                              onClick={() => openEditModal(member)}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-[#f8f6f5]"
                            >
                              <Pencil size={15} />
                              Edit staff
                            </button>

                            <button
                              onClick={() => handleDelete(member)}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={15} />
                              Remove staff
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredStaff.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-14 text-center">
                        <Users
                          size={30}
                          className="mx-auto mb-3 text-gray-300"
                        />

                        <p className="text-sm font-medium text-gray-700">
                          No staff members found
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Try another search or change your filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
              Showing {filteredStaff.length} of {staff.length} staff members
            </div>
          </div>
        </div>
      </main>

      {/* ADD / EDIT STAFF MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#29252b]">
                  {editingStaff ? "Edit staff member" : "Add staff member"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter the employee's information and assignment.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full name *
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter staff name"
                  className="h-11 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-[#a875ad]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email address *
                  </label>

                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="staff@example.com"
                    className="h-11 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-[#a875ad]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone number *
                  </label>

                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="0803 123 4567"
                    className="h-11 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-[#a875ad]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Role *
                </label>

                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value })
                  }
                  className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#a875ad]"
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Branch *
                  </label>

                  <select
                    value={form.branch}
                    onChange={(e) =>
                      setForm({ ...form, branch: e.target.value })
                    }
                    className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#a875ad]"
                  >
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Employment status *
                  </label>

                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#a875ad]"
                  >
                    <option value="Active">Active</option>
                    <option value="On leave">On leave</option>
                  </select>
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
                  {editingStaff ? "Save changes" : "Save staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STAFF DETAILS MODAL */}
      {selectedStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f6eef7] text-sm font-semibold text-[#95649a]">
                  {selectedStaff.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <div>
                  <h2 className="font-semibold text-[#29252b]">
                    {selectedStaff.name}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Staff profile
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedStaff(null)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5">
              <DetailRow
                icon={<Mail size={17} />}
                label="Email address"
                value={selectedStaff.email}
              />

              <DetailRow
                icon={<Phone size={17} />}
                label="Phone number"
                value={selectedStaff.phone}
              />

              <DetailRow
                icon={<ShieldCheck size={17} />}
                label="Role"
                value={selectedStaff.role}
              />

              <DetailRow
                icon={<Building2 size={17} />}
                label="Assigned branch"
                value={selectedStaff.branch}
              />

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-sm text-gray-500">
                  Employment status
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                    selectedStaff.status
                  )}`}
                >
                  {selectedStaff.status}
                </span>
              </div>
            </div>

            <button
              onClick={() => openEditModal(selectedStaff)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-[#a875ad] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#95649a]"
            >
              <Pencil size={15} />
              Edit staff member
            </button>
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

function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-gray-400">{icon}</div>

      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 text-sm text-gray-700">{value}</p>
      </div>
    </div>
  );
}
