
"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Search,
  Bell,
  BookOpen,
  LayoutDashboard,
  ScanLine,
  ShoppingBag,
  Boxes,
  Receipt,
  Users,
  Wallet,
  UserRoundCog,
  Truck,
  Building2,
  BarChart3,
  Settings,
  ChevronRight,
  ChevronDown,
  FileText,
  ShieldCheck,
  Store,
} from "lucide-react";

const documentation = [
  {
    id: "overview",
    title: "Introduction to ATELIER",
    category: "Getting Started",
    icon: Store,
    summary: "Understand the purpose and main features of ATELIER.",
    sections: [
      {
        heading: "What is ATELIER?",
        content:
          "ATELIER is a boutique management system designed to help fashion retailers manage their daily store operations from one place.",
      },
      {
        heading: "Main features",
        content:
          "ATELIER brings together point of sale, product management, inventory tracking, sales records, customer management, expenses, staff, suppliers, branches and reports.",
      },
      {
        heading: "Getting started",
        content:
          "Begin by setting up your store information, adding products, configuring inventory and creating staff records. Review your dashboard to monitor store activity.",
      },
    ],
  },
  {
    id: "dashboard",
    title: "Dashboard",
    category: "Store Operations",
    icon: LayoutDashboard,
    summary: "Understand your store's performance overview.",
    sections: [
      {
        heading: "Dashboard overview",
        content:
          "The dashboard provides a summary of important store information, including sales, customers, inventory and other business performance indicators.",
      },
      {
        heading: "Using dashboard information",
        content:
          "Review the available figures regularly to understand store activity and identify areas that may need attention.",
      },
    ],
  },
  {
    id: "pos",
    title: "Point of Sale",
    category: "Store Operations",
    icon: ScanLine,
    summary: "Learn how to process customer purchases.",
    sections: [
      {
        heading: "Starting a sale",
        content:
          "Open Point of Sale and search for the product the customer wants to purchase. Select the correct product variant or size.",
      },
      {
        heading: "Managing the cart",
        content:
          "Add products to the cart, review quantities and check the subtotal. Apply any authorised discount before proceeding.",
      },
      {
        heading: "Completing payment",
        content:
          "Select the payment method, confirm the amount received where applicable and review the transaction before completing the sale.",
      },
    ],
  },
  {
    id: "products",
    title: "Products",
    category: "Inventory Management",
    icon: ShoppingBag,
    summary: "Manage your boutique's product catalogue.",
    sections: [
      {
        heading: "Adding products",
        content:
          "Enter the product name, SKU, category, selling price and available variants. Use clear product names and unique SKUs.",
      },
      {
        heading: "Editing products",
        content:
          "Open an existing product to update its information. Review the changes before saving.",
      },
      {
        heading: "Product organisation",
        content:
          "Use categories, product identifiers and sizes to keep your catalogue organised and easy to search.",
      },
    ],
  },
  {
    id: "inventory",
    title: "Inventory",
    category: "Inventory Management",
    icon: Boxes,
    summary: "Monitor stock and record stock adjustments.",
    sections: [
      {
        heading: "Checking stock",
        content:
          "Review product quantities and available sizes to understand what is currently in stock.",
      },
      {
        heading: "Stock adjustments",
        content:
          "Record stock received or authorised corrections. Select the correct product and variant before changing quantities.",
      },
      {
        heading: "Low stock",
        content:
          "Pay attention to low-stock and out-of-stock indicators so that you can plan replenishment.",
      },
    ],
  },
  {
    id: "sales",
    title: "Sales",
    category: "Store Operations",
    icon: Receipt,
    summary: "Review completed transactions and receipts.",
    sections: [
      {
        heading: "Sales records",
        content:
          "The Sales section displays recorded transactions and relevant customer, payment and transaction information.",
      },
      {
        heading: "Viewing receipts",
        content:
          "Open a transaction to review its receipt details. Check the sale reference, products, quantities and payment information.",
      },
    ],
  },
  {
    id: "customers",
    title: "Customers",
    category: "Customer Management",
    icon: Users,
    summary: "Maintain customer information and purchase records.",
    sections: [
      {
        heading: "Adding customers",
        content:
          "Record a customer's name, phone number and email address where provided.",
      },
      {
        heading: "Managing customer records",
        content:
          "Keep customer details accurate and update records when necessary. Only collect information needed for legitimate store operations.",
      },
    ],
  },
  {
    id: "expenses",
    title: "Expenses",
    category: "Financial Management",
    icon: Wallet,
    summary: "Record and review store expenses.",
    sections: [
      {
        heading: "Recording expenses",
        content:
          "Enter the expense description, amount, category and date. Use the correct category to make expense reporting easier.",
      },
      {
        heading: "Reviewing expenses",
        content:
          "Review recorded expenses regularly and compare spending across the available categories.",
      },
    ],
  },
  {
    id: "staff",
    title: "Staff",
    category: "Team Management",
    icon: UserRoundCog,
    summary: "Manage employee records and branch assignments.",
    sections: [
      {
        heading: "Adding staff",
        content:
          "Enter the employee's details, role, assigned branch and current employment status.",
      },
      {
        heading: "Staff access",
        content:
          "In the completed system, access permissions should be assigned according to each employee's responsibilities.",
      },
    ],
  },
  {
    id: "suppliers",
    title: "Suppliers",
    category: "Business Management",
    icon: Truck,
    summary: "Maintain supplier information.",
    sections: [
      {
        heading: "Supplier records",
        content:
          "Maintain supplier names, contact details, product categories and other relevant business information.",
      },
      {
        heading: "Supplier management",
        content:
          "Keep supplier records updated so that your team can easily identify and contact the correct suppliers.",
      },
    ],
  },
  {
    id: "branches",
    title: "Branches",
    category: "Business Management",
    icon: Building2,
    summary: "Manage different store locations.",
    sections: [
      {
        heading: "Adding branches",
        content:
          "Enter the branch name, location and relevant contact information.",
      },
      {
        heading: "Branch operations",
        content:
          "Use branch records to organise store operations and review information by location.",
      },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    category: "Financial Management",
    icon: BarChart3,
    summary: "Understand business reports and performance.",
    sections: [
      {
        heading: "Available reports",
        content:
          "Reports can include sales, product performance, inventory valuation, payment summaries, profit summaries and returns.",
      },
      {
        heading: "Exporting reports",
        content:
          "Where export is available, review the selected report and date range before exporting the information.",
      },
    ],
  },
  {
    id: "settings",
    title: "Settings",
    category: "Account Management",
    icon: Settings,
    summary: "Manage account and store preferences.",
    sections: [
      {
        heading: "Store preferences",
        content:
          "Use available settings to manage supported store preferences and account information.",
      },
      {
        heading: "Account security",
        content:
          "Keep login credentials private. Only authorised users should manage account access and security settings.",
      },
    ],
  },
];

const categories = [
  "All Sections",
  ...new Set(documentation.map((item) => item.category)),
];

export default function DocumentationPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Sections");
  const [selectedDoc, setSelectedDoc] = useState(documentation[0]);
  const [expandedSections, setExpandedSections] = useState(true);

  const filteredDocs = documentation.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.summary.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Sections" || doc.category === category;

    return matchesSearch && matchesCategory;
  });

  function selectDocument(doc) {
    setSelectedDoc(doc);
    setExpandedSections(true);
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
              Documentation
            </h1>

            <p className="mt-1 text-sm text-[#888]">
              Learn how to use the ATELIER management system.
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

        {/* INTRO BANNER */}
        <section className="mb-7 flex flex-col justify-between gap-5 rounded-2xl bg-[#252125] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#b27eb6]/20 text-[#d7afd9]">
              <BookOpen size={23} />
            </div>

            <h2 className="text-xl font-semibold sm:text-2xl">
              ATELIER User Guide
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#c3bdc3]">
              Everything you need to understand the features,
              tools and everyday workflows in your boutique
              management system.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <FileText size={23} className="text-[#d7afd9]" />

            <div>
              <p className="text-sm font-semibold">
                User Manual
              </p>
              <p className="mt-1 text-xs text-[#aaa]">
                {documentation.length} documentation sections
              </p>
            </div>
          </div>
        </section>

        {/* SEARCH */}
        <section className="mb-6 rounded-xl border border-[#e5e2df] bg-white p-4">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documentation..."
              className="h-11 w-full rounded-lg border border-[#e5e2df] pl-10 pr-3 text-sm outline-none focus:border-[#b27eb6]"
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-3 py-1.5 text-[11px] transition ${
                  category === item
                    ? "bg-[#b27eb6] text-white"
                    : "bg-[#f5f3f1] text-[#777] hover:bg-[#eee9ed]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* DOCUMENTATION LAYOUT */}
        <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* SIDEBAR NAVIGATION */}
          <aside className="rounded-xl border border-[#e5e2df] bg-white p-4">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#999]">
              Documentation
            </h2>

            <div className="space-y-1">
              {filteredDocs.map((doc) => {
                const Icon = doc.icon;
                const active = selectedDoc?.id === doc.id;

                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => selectDocument(doc)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-xs transition ${
                      active
                        ? "bg-[#f4edf4] font-semibold text-[#95649a]"
                        : "text-[#666] hover:bg-[#f8f6f5]"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="flex-1">{doc.title}</span>

                    {active && <ChevronRight size={15} />}
                  </button>
                );
              })}

              {filteredDocs.length === 0 && (
                <p className="px-3 py-5 text-xs text-[#999]">
                  No matching sections found.
                </p>
              )}
            </div>
          </aside>

          {/* DOCUMENT CONTENT */}
          <section className="min-h-[450px] rounded-xl border border-[#e5e2df] bg-white p-5 sm:p-7">
            {selectedDoc && filteredDocs.some(
              (doc) => doc.id === selectedDoc.id
            ) ? (
              <>
                <div className="mb-6 border-b border-[#eee] pb-5">
                  <p className="text-xs font-medium text-[#a274a5]">
                    {selectedDoc.category}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-[#292929]">
                    {selectedDoc.title}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#888]">
                    {selectedDoc.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedSections((prev) => !prev)}
                  className="mb-4 flex w-full items-center justify-between rounded-lg bg-[#faf8f7] px-4 py-3 text-left"
                >
                  <span className="text-sm font-semibold text-[#444]">
                    Guide contents
                  </span>

                  <ChevronDown
                    size={17}
                    className={`text-[#888] transition ${
                      expandedSections ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedSections && (
                  <div className="space-y-6">
                    {selectedDoc.sections.map((section, index) => (
                      <article key={section.heading}>
                        <div className="mb-2 flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f4edf4] text-xs font-semibold text-[#a274a5]">
                            {index + 1}
                          </span>

                          <h3 className="text-sm font-semibold text-[#333]">
                            {section.heading}
                          </h3>
                        </div>

                        <p className="pl-10 text-sm leading-7 text-[#777]">
                          {section.content}
                        </p>
                      </article>
                    ))}
                  </div>
                )}

                <div className="mt-9 flex gap-3 rounded-xl border border-[#e9e1ea] bg-[#faf7fa] p-4">
                  <ShieldCheck
                    size={19}
                    className="shrink-0 text-[#a274a5]"
                  />

                  <p className="text-xs leading-5 text-[#777]">
                    Always follow your store's procedures and
                    assigned permissions when using ATELIER.
                  </p>
                </div>
              </>
            ) : (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <BookOpen size={30} className="mb-3 text-[#ccc]" />

                <h2 className="text-sm font-semibold text-[#444]">
                  Select a documentation section
                </h2>

                <p className="mt-1 text-xs text-[#999]">
                  Choose a guide from the navigation panel.
                </p>

                {filteredDocs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => selectDocument(filteredDocs[0])}
                    className="mt-4 rounded-lg bg-[#b27eb6] px-4 py-2.5 text-xs font-medium text-white"
                  >
                    Open first guide
                  </button>
                )}
              </div>
            )}
          </section>
        </div>

        {/* FOOTER */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e2df] pt-5">
          <p className="text-xs text-[#999]">
            ATELIER · Store Management Documentation
          </p>

          <p className="text-xs text-[#999]">
            User Guide
          </p>
        </div>
      </main>
    </div>
  );
}
