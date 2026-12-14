
"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Search,
  Bell,
  HelpCircle,
  ShoppingBag,
  Package,
  Users,
  CreditCard,
  Settings,
  ChevronDown,
  MessageCircle,
  Mail,
  BookOpen,
  Send,
} from "lucide-react";

const helpTopics = [
  {
    title: "Getting started with ATELIER",
    category: "Getting Started",
    description: "Learn how to set up your boutique and manage your dashboard.",
    icon: BookOpen,
    answer:
      "Start by reviewing your store profile, adding your products, setting up your branches and inviting your staff members. You can then begin recording sales through the Point of Sale page.",
  },
  {
    title: "Managing products",
    category: "Products",
    description: "Learn how to add, edit and organise your products.",
    icon: ShoppingBag,
    answer:
      "Open Products from the sidebar. You can add a product, enter its name, SKU, category and selling price, then add available sizes and stock quantities. You can also edit existing products.",
  },
  {
    title: "Managing inventory",
    category: "Inventory",
    description: "Understand stock levels and inventory adjustments.",
    icon: Package,
    answer:
      "Open Inventory to review available stock. Use stock adjustments when recording additional stock or correcting inventory quantities. Always check the selected size or variant before making an adjustment.",
  },
  {
    title: "Recording sales",
    category: "Sales",
    description: "Learn how to process customer purchases.",
    icon: CreditCard,
    answer:
      "Open Point of Sale, search for products, select the correct sizes and quantities, add the customer if applicable, and proceed to checkout. Confirm the payment information before completing a transaction.",
  },
  {
    title: "Managing staff",
    category: "Staff",
    description: "Learn how to manage your boutique employees.",
    icon: Users,
    answer:
      "Open Staff to review employee records. Depending on your permissions, you can add staff members, update their details, assign branches and manage their employment status.",
  },
  {
    title: "Account and settings",
    category: "Settings",
    description: "Manage your store and account preferences.",
    icon: Settings,
    answer:
      "Open Settings to review the available store preferences. Account and access options should only be changed by authorised users.",
  },
];

const categories = [
  "All Topics",
  "Getting Started",
  "Products",
  "Inventory",
  "Sales",
  "Staff",
  "Settings",
];

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Topics");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [question, setQuestion] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredTopics = helpTopics.filter((topic) => {
    const matchesSearch =
      topic.title.toLowerCase().includes(search.toLowerCase()) ||
      topic.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Topics" || topic.category === category;

    return matchesSearch && matchesCategory;
  });

  function handleSupportSubmit(e) {
    e.preventDefault();

    if (!question.trim() || !email.trim()) return;

    setSubmitted(true);
    setQuestion("");
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-[#f9f8f6] md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-xs text-[#999]">
              Store Management / More
            </p>

            <h1 className="text-2xl font-semibold text-[#252525]">
              Help & Support
            </h1>

            <p className="mt-1 text-sm text-[#888]">
              Find answers and get help using ATELIER.
            </p>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e2df] bg-white text-[#555]"
          >
            <Bell size={18} />
          </button>
        </div>

        {/* INTRO */}
        <section className="mb-7 rounded-2xl bg-[#252125] p-7 text-white sm:p-9">
          <div className="max-w-2xl">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#b27eb6]/20 text-[#d7afd9]">
              <HelpCircle size={23} />
            </div>

            <h2 className="text-xl font-semibold sm:text-2xl">
              How can we help you?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#c3bdc3]">
              Search for answers about products, sales, inventory,
              staff management and other store operations.
            </p>

            <div className="relative mt-6">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999]"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for help..."
                className="h-12 w-full rounded-lg border border-white/10 bg-white px-11 text-sm text-[#333] outline-none focus:border-[#b27eb6]"
              />
            </div>
          </div>
        </section>

        {/* TOPICS */}
        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#292929]">
                Help Centre
              </h2>
              <p className="mt-1 text-xs text-[#999]">
                Browse guides for common store operations.
              </p>
            </div>

            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-10 appearance-none rounded-lg border border-[#e5e2df] bg-white px-3 pr-9 text-xs text-[#555] outline-none focus:border-[#b27eb6]"
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <button
                  key={topic.title}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className="rounded-xl border border-[#e5e2df] bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-[#c9a1cb] hover:shadow-sm"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f4edf4] text-[#a274a5]">
                    <Icon size={19} />
                  </div>

                  <h3 className="text-sm font-semibold text-[#333]">
                    {topic.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#888]">
                    {topic.description}
                  </p>

                  <p className="mt-4 text-xs font-medium text-[#a274a5]">
                    Read guide →
                  </p>
                </button>
              );
            })}
          </div>

          {filteredTopics.length === 0 && (
            <div className="rounded-xl border border-[#e5e2df] bg-white p-10 text-center">
              <Search size={25} className="mx-auto mb-3 text-[#bbb]" />
              <p className="text-sm font-medium text-[#444]">
                No matching help topics
              </p>
              <p className="mt-1 text-xs text-[#999]">
                Try a different search term or category.
              </p>
            </div>
          )}
        </section>

        {/* CONTACT SUPPORT */}
        <section className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-[#e5e2df] bg-white p-6">
            <h2 className="text-base font-semibold text-[#292929]">
              Contact Support
            </h2>

            <p className="mt-2 text-xs leading-5 text-[#888]">
              Have a question that isn't covered in our guides?
              Submit your enquiry below.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-[#d9e9dc] bg-[#f1f8f2] p-4">
                <p className="text-sm font-semibold text-[#39734b]">
                  Enquiry saved in this demo.
                </p>
                <p className="mt-1 text-xs text-[#64836c]">
                  A support submission endpoint is needed to send it
                  to the ATELIER support team.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-medium text-[#39734b] underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSupportSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#555]">
                    Your email address
                  </label>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-lg border border-[#e5e2df] px-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#555]">
                    How can we help?
                  </label>

                  <textarea
                    required
                    rows={4}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Describe the issue or question..."
                    className="w-full resize-none rounded-lg border border-[#e5e2df] p-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#b27eb6] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#9d68a2]"
                >
                  <Send size={15} />
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>

          <div className="rounded-xl border border-[#e5e2df] bg-white p-6">
            <h2 className="text-base font-semibold text-[#292929]">
              Other ways to get help
            </h2>

            <p className="mt-2 text-xs leading-5 text-[#888]">
              Use these support options when they are configured
              for your organisation.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3 rounded-lg bg-[#faf8f7] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f4edf4] text-[#a274a5]">
                  <Mail size={18} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[#444]">
                    Email Support
                  </p>
                  <p className="mt-1 text-xs text-[#999]">
                    Support email address will be configured later.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg bg-[#faf8f7] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f4edf4] text-[#a274a5]">
                  <MessageCircle size={18} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[#444]">
                    Live Assistance
                  </p>
                  <p className="mt-1 text-xs text-[#999]">
                    Live chat can be connected when a support service
                    is available.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg bg-[#faf8f7] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f4edf4] text-[#a274a5]">
                  <BookOpen size={18} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[#444]">
                    Documentation
                  </p>
                  <p className="mt-1 text-xs text-[#999]">
                    Browse the ATELIER user documentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* GUIDE MODAL */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedTopic(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#a274a5]">
                  {selectedTopic.category}
                </p>

                <h2 className="mt-2 text-lg font-semibold text-[#292929]">
                  {selectedTopic.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                className="text-sm text-[#888] hover:text-[#333]"
              >
                Close
              </button>
            </div>

            <p className="text-sm leading-7 text-[#666]">
              {selectedTopic.answer}
            </p>

            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="mt-7 w-full rounded-lg bg-[#b27eb6] py-3 text-sm font-medium text-white hover:bg-[#9d68a2]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
