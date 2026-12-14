
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ShoppingBag,
  Search,
  Bell,
  Plus,
  ChevronDown,
  SlidersHorizontal,
  Boxes,
  AlertTriangle,
  Package,
  ArrowDownToLine,
  ArrowUpFromLine,
  X,
  CheckCircle2,
} from "lucide-react";

const initialInventory = [
  {
    name: "Ivory Sculpted Blazer",
    sku: "AT-BLZ-001",
    category: "Blazers",
    variants: [
      { size: "S", stock: 2 },
      { size: "M", stock: 4 },
      { size: "L", stock: 3 },
      { size: "XL", stock: 3 },
    ],
  },
  {
    name: "Mauve Satin Midi",
    sku: "AT-DRS-002",
    category: "Dresses",
    variants: [
      { size: "S", stock: 2 },
      { size: "M", stock: 3 },
      { size: "L", stock: 3 },
    ],
  },
  {
    name: "Noir Structured Tote",
    sku: "AT-BAG-003",
    category: "Bags",
    variants: [{ size: "One Size", stock: 15 }],
  },
  {
    name: "Champagne Silk Shirt",
    sku: "AT-SHR-004",
    category: "Shirts",
    variants: [
      { size: "S", stock: 2 },
      { size: "M", stock: 3 },
      { size: "L", stock: 3 },
      { size: "XL", stock: 2 },
    ],
  },
  {
    name: "Classic Black Heels",
    sku: "AT-SHO-005",
    category: "Shoes",
    variants: [
      { size: "37", stock: 1 },
      { size: "38", stock: 2 },
      { size: "39", stock: 1 },
      { size: "40", stock: 1 },
      { size: "41", stock: 1 },
    ],
  },
];

const getTotalStock = (product) =>
  product.variants.reduce(
    (total, variant) => total + Number(variant.stock),
    0
  );

const getStatus = (stock) => {
  if (stock === 0) return "Out of stock";
  if (stock <= 5) return "Low stock";
  return "In stock";
};

export default function InventoryPage() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [statusFilter, setStatusFilter] = useState("All stock");
  const [showFilters, setShowFilters] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [adjustmentType, setAdjustmentType] = useState("add");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("New stock received");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const totalUnits = inventory.reduce(
    (total, product) => total + getTotalStock(product),
    0
  );

  const lowStock = inventory.filter(
    (product) => getStatus(getTotalStock(product)) === "Low stock"
  ).length;

  const outOfStock = inventory.filter(
    (product) => getTotalStock(product) === 0
  ).length;

  const filteredInventory = useMemo(() => {
    return inventory.filter((product) => {
      const stock = getTotalStock(product);
      const status = getStatus(stock);

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All categories" ||
        product.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All stock" || status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [inventory, search, categoryFilter, statusFilter]);

  const openAdjustment = (product, type) => {
    setSelectedProduct(product);
    setAdjustmentType(type);
    setSelectedSize(product.variants[0]?.size || "");
    setQuantity("");
    setReason(
      type === "add" ? "New stock received" : "Damaged or missing stock"
    );
    setError("");
  };

  const closeAdjustment = () => {
    setSelectedProduct(null);
    setError("");
  };

  const saveAdjustment = (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const amount = Number(quantity);

    if (!selectedSize) {
      setError("Please select a product size.");
      return;
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      setError("Enter a valid quantity greater than zero.");
      return;
    }

    const currentVariant = selectedProduct.variants.find(
      (variant) => variant.size === selectedSize
    );

    if (!currentVariant) {
      setError("The selected size could not be found.");
      return;
    }

    if (adjustmentType === "remove" && amount > currentVariant.stock) {
      setError("You cannot remove more units than are currently available.");
      return;
    }

    setInventory((current) =>
      current.map((product) => {
        if (product.sku !== selectedProduct.sku) return product;

        return {
          ...product,
          variants: product.variants.map((variant) => {
            if (variant.size !== selectedSize) return variant;

            return {
              ...variant,
              stock:
                adjustmentType === "add"
                  ? variant.stock + amount
                  : variant.stock - amount,
            };
          }),
        };
      })
    );

    setSuccess(
      `${amount} unit(s) ${adjustmentType === "add" ? "added to" : "removed from"} ${selectedProduct.name} (${selectedSize}).`
    );

    closeAdjustment();
  };

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("All categories");
    setStatusFilter("All stock");
  };

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#171717]">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          {/* HEADER */}
          <header className="flex min-h-[72px] flex-wrap items-center gap-4 border-b border-[#e5e2df] bg-white px-5 py-3 lg:px-7">
            <div className="relative w-full max-w-[420px]">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                placeholder="Search products or SKU..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-[38px] w-full rounded-md bg-[#f4f3f1] pl-9 pr-3 text-sm outline-none"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button className="hidden h-[36px] items-center gap-2 rounded-md border border-[#e5e2df] bg-white px-4 text-sm sm:flex">
                <ShoppingBag size={15} />
                Main Store
                <ChevronDown size={14} />
              </button>

              <button className="relative rounded-md p-2 hover:bg-gray-100">
                <Bell size={18} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b27eb6]" />
              </button>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <div className="px-5 py-7 lg:px-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-[30px] font-semibold tracking-tight">
                  Inventory
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Monitor stock levels and manage product quantities.
                </p>
              </div>

              <button
                onClick={() =>
                  inventory.length > 0 &&
                  openAdjustment(inventory[0], "add")
                }
                disabled={inventory.length === 0}
                className="flex items-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#a56eaa] disabled:opacity-50"
              >
                <Plus size={16} />
                Add stock
              </button>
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

            {/* SUMMARY CARDS */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Products tracked</p>
                  <Package size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">
                  {inventory.length}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Different product listings
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total stock units</p>
                  <Boxes size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{totalUnits}</p>
                <p className="mt-1 text-xs text-gray-400">
                  Across all product sizes
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Low stock</p>
                  <AlertTriangle size={19} className="text-amber-600" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{lowStock}</p>
                <p className="mt-1 text-xs text-gray-400">
                  Products needing attention
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Out of stock</p>
                  <Package size={19} className="text-red-500" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{outOfStock}</p>
                <p className="mt-1 text-xs text-gray-400">
                  Products unavailable
                </p>
              </div>
            </div>

            {/* INVENTORY TABLE */}
            <div className="overflow-hidden rounded-lg border border-[#e5e2df] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e2df] p-4">
                <div className="relative w-full max-w-[360px]">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search inventory..."
                    className="h-[38px] w-full rounded-md border border-[#dedbd8] pl-9 pr-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex h-[38px] items-center gap-2 rounded-md border border-[#dedbd8] px-3 text-sm hover:bg-gray-50"
                >
                  <SlidersHorizontal size={15} />
                  Filters
                  <ChevronDown size={14} />
                </button>
              </div>

              {showFilters && (
                <div className="flex flex-wrap items-end gap-4 border-b border-[#e5e2df] bg-[#faf9f7] p-4">
                  <div>
                    <label className="mb-1.5 block text-xs text-gray-500">
                      Category
                    </label>
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="h-9 rounded-md border border-[#dedbd8] bg-white px-3 text-sm"
                    >
                      <option>All categories</option>
                      {[...new Set(inventory.map((item) => item.category))].map(
                        (category) => (
                          <option key={category}>{category}</option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-gray-500">
                      Stock status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="h-9 rounded-md border border-[#dedbd8] bg-white px-3 text-sm"
                    >
                      <option>All stock</option>
                      <option>In stock</option>
                      <option>Low stock</option>
                      <option>Out of stock</option>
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
                <div className="grid min-w-[850px] grid-cols-[2fr_1fr_1.4fr_0.8fr_1fr_1fr] border-b border-[#e5e2df] px-5 py-4 text-xs font-medium text-gray-500">
                  <div>Product</div>
                  <div>Category</div>
                  <div>Size breakdown</div>
                  <div>Total</div>
                  <div>Status</div>
                  <div>Actions</div>
                </div>

                {filteredInventory.map((product) => {
                  const stock = getTotalStock(product);
                  const status = getStatus(stock);

                  return (
                    <div
                      key={product.sku}
                      className="grid min-w-[850px] grid-cols-[2fr_1fr_1.4fr_0.8fr_1fr_1fr] items-center border-b border-[#e5e2df] px-5 py-4 last:border-0 hover:bg-[#fcfbfa]"
                    >
                      <div>
                        <p className="text-sm font-medium">{product.name}</p>
                        <p className="mt-1 text-xs text-gray-400">
                          {product.sku}
                        </p>
                      </div>

                      <div className="text-sm text-gray-500">
                        {product.category}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {product.variants.map((variant) => (
                          <span
                            key={variant.size}
                            className="rounded bg-[#f3f1ef] px-2 py-1 text-xs text-gray-600"
                          >
                            {variant.size}: {variant.stock}
                          </span>
                        ))}
                      </div>

                      <div className="text-sm font-semibold">{stock}</div>

                      <div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs ${
                            status === "Low stock"
                              ? "bg-[#f5e8f4] text-[#9b649f]"
                              : status === "Out of stock"
                                ? "bg-red-50 text-red-600"
                                : "bg-[#edf4ee] text-[#718b75]"
                          }`}
                        >
                          {status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openAdjustment(product, "add")}
                          title="Add stock"
                          className="rounded-md p-2 text-green-700 hover:bg-green-50"
                        >
                          <ArrowDownToLine size={17} />
                        </button>

                        <button
                          onClick={() => openAdjustment(product, "remove")}
                          title="Remove stock"
                          className="rounded-md p-2 text-red-500 hover:bg-red-50"
                        >
                          <ArrowUpFromLine size={17} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* MOBILE */}
              <div className="md:hidden">
                {filteredInventory.map((product) => {
                  const stock = getTotalStock(product);
                  const status = getStatus(stock);

                  return (
                    <div
                      key={product.sku}
                      className="border-b border-[#e5e2df] p-4 last:border-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            {product.sku}
                          </p>
                        </div>

                        <span className="rounded-full bg-[#f5e8f4] px-2 py-1 text-xs text-[#9b649f]">
                          {status}
                        </span>
                      </div>

                      <p className="mt-3 text-xs text-gray-500">
                        {product.category}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {product.variants.map((variant) => (
                          <span
                            key={variant.size}
                            className="rounded bg-[#f3f1ef] px-2 py-1 text-xs"
                          >
                            {variant.size}: {variant.stock}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-sm">
                          Total: <strong>{stock}</strong>
                        </p>

                        <div className="flex gap-2">
                          <button
                            onClick={() => openAdjustment(product, "add")}
                            className="flex items-center gap-1 rounded-md bg-green-50 px-3 py-2 text-xs text-green-700"
                          >
                            <Plus size={14} />
                            Add
                          </button>

                          <button
                            onClick={() => openAdjustment(product, "remove")}
                            className="flex items-center gap-1 rounded-md bg-red-50 px-3 py-2 text-xs text-red-600"
                          >
                            <ArrowUpFromLine size={14} />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredInventory.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <Boxes size={30} className="mx-auto text-gray-300" />
                  <p className="mt-3 text-sm font-medium">
                    No inventory found
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Try changing your search or filters.
                  </p>
                </div>
              )}

              <div className="border-t border-[#e5e2df] px-5 py-3 text-xs text-gray-500">
                Showing {filteredInventory.length} of {inventory.length} products
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* STOCK ADJUSTMENT MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-[460px] overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#e5e2df] p-5">
              <div>
                <h2 className="text-lg font-semibold">
                  {adjustmentType === "add" ? "Add stock" : "Remove stock"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedProduct.name}
                </p>
              </div>

              <button
                onClick={closeAdjustment}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={saveAdjustment} className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Product size
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#dedbd8] bg-white px-3 text-sm outline-none focus:border-[#b27eb6]"
                >
                  {selectedProduct.variants.map((variant) => (
                    <option key={variant.size} value={variant.size}>
                      {variant.size} — {variant.stock} currently available
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Adjustment type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAdjustmentType("add");
                      setReason("New stock received");
                      setError("");
                    }}
                    className={`flex items-center justify-center gap-2 rounded-md border p-3 text-sm ${
                      adjustmentType === "add"
                        ? "border-green-600 bg-green-50 text-green-700"
                        : "border-[#dedbd8]"
                    }`}
                  >
                    <ArrowDownToLine size={16} />
                    Add stock
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAdjustmentType("remove");
                      setReason("Damaged or missing stock");
                      setError("");
                    }}
                    className={`flex items-center justify-center gap-2 rounded-md border p-3 text-sm ${
                      adjustmentType === "remove"
                        ? "border-red-500 bg-red-50 text-red-600"
                        : "border-[#dedbd8]"
                    }`}
                  >
                    <ArrowUpFromLine size={16} />
                    Remove stock
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  className="h-10 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Reason
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#dedbd8] bg-white px-3 text-sm outline-none"
                >
                  {adjustmentType === "add" ? (
                    <>
                      <option>New stock received</option>
                      <option>Customer return</option>
                      <option>Stock correction</option>
                      <option>Other</option>
                    </>
                  ) : (
                    <>
                      <option>Damaged or missing stock</option>
                      <option>Stock correction</option>
                      <option>Internal use</option>
                      <option>Other</option>
                    </>
                  )}
                </select>
              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-[#e5e2df] pt-4">
                <button
                  type="button"
                  onClick={closeAdjustment}
                  className="rounded-md border border-[#dedbd8] px-4 py-2 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-md bg-[#b27eb6] px-5 py-2 text-sm text-white hover:bg-[#a56eaa]"
                >
                  Confirm adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
