
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  ShoppingBag,
  Search,
  Bell,
  Plus,
  ChevronDown,
  Package,
  Pencil,
  Trash2,
  X,
  Boxes,
  AlertTriangle,
  CheckCircle2,
  Filter,
} from "lucide-react";

const initialProducts = [
  {
    name: "Ivory Sculpted Blazer",
    sku: "AT-BLZ-001",
    category: "Blazers",
    price: 78500,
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
    price: 62000,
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
    price: 54000,
    variants: [{ size: "One Size", stock: 15 }],
  },
  {
    name: "Champagne Silk Shirt",
    sku: "AT-SHR-004",
    category: "Shirts",
    price: 45500,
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
    price: 39000,
    variants: [
      { size: "37", stock: 1 },
      { size: "38", stock: 2 },
      { size: "39", stock: 1 },
      { size: "40", stock: 1 },
      { size: "41", stock: 1 },
    ],
  },
];

const categories = [
  "Blazers",
  "Dresses",
  "Shirts",
  "Shoes",
  "Bags",
  "Accessories",
];

const formatPrice = (amount) =>
  `₦${Number(amount || 0).toLocaleString("en-NG")}`;

const getTotalStock = (product) =>
  product.variants.reduce((total, variant) => total + Number(variant.stock || 0), 0);

const getStatus = (stock) => {
  if (stock === 0) return "Out of stock";
  if (stock <= 5) return "Low stock";
  return "In stock";
};

const emptyForm = {
  name: "",
  sku: "",
  category: "Dresses",
  price: "",
  variants: [{ size: "S", stock: 0 }],
};

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [statusFilter, setStatusFilter] = useState("All stock");
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingSku, setEditingSku] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deleteSku, setDeleteSku] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const totalStock = getTotalStock(product);
      const status = getStatus(totalStock);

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
  }, [products, search, categoryFilter, statusFilter]);

  const totalStock = products.reduce(
    (total, product) => total + getTotalStock(product),
    0
  );

  const lowStockCount = products.filter(
    (product) => getStatus(getTotalStock(product)) === "Low stock"
  ).length;

  const outOfStockCount = products.filter(
    (product) => getTotalStock(product) === 0
  ).length;

  const openAddModal = () => {
    setEditingSku(null);
    setForm({
      ...emptyForm,
      variants: [{ size: "S", stock: 0 }],
    });
    setError("");
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingSku(product.sku);
    setForm({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: String(product.price),
      variants: product.variants.map((variant) => ({ ...variant })),
    });
    setError("");
    setShowModal(true);
  };

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const updateVariant = (index, field, value) => {
    setForm((current) => ({
      ...current,
      variants: current.variants.map((variant, i) =>
        i === index ? { ...variant, [field]: value } : variant
      ),
    }));
  };

  const addVariant = () => {
    setForm((current) => ({
      ...current,
      variants: [...current.variants, { size: "", stock: 0 }],
    }));
  };

  const removeVariant = (index) => {
    setForm((current) => ({
      ...current,
      variants: current.variants.filter((_, i) => i !== index),
    }));
  };

  const saveProduct = (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.sku.trim() || !form.price) {
      setError("Please complete the product name, SKU and price.");
      return;
    }

    if (Number(form.price) <= 0 || !Number.isFinite(Number(form.price))) {
      setError("Enter a valid product price.");
      return;
    }

    if (!form.variants.length) {
      setError("Add at least one size or product variant.");
      return;
    }

    const validVariants = form.variants.every(
      (variant) =>
        variant.size.trim() !== "" &&
        Number.isInteger(Number(variant.stock)) &&
        Number(variant.stock) >= 0
    );

    if (!validVariants) {
      setError("Every variant needs a size and a valid stock quantity.");
      return;
    }

    const duplicateSize = form.variants.some((variant, index) =>
      form.variants.some(
        (other, otherIndex) =>
          index !== otherIndex &&
          variant.size.trim().toLowerCase() === other.size.trim().toLowerCase()
      )
    );

    if (duplicateSize) {
      setError("Each size or variant must be unique.");
      return;
    }

    const duplicateSku = products.some(
      (product) =>
        product.sku.toLowerCase() === form.sku.trim().toLowerCase() &&
        product.sku !== editingSku
    );

    if (duplicateSku) {
      setError("This SKU is already being used by another product.");
      return;
    }

    const productData = {
      name: form.name.trim(),
      sku: form.sku.trim().toUpperCase(),
      category: form.category,
      price: Number(form.price),
      variants: form.variants.map((variant) => ({
        size: variant.size.trim(),
        stock: Number(variant.stock),
      })),
    };

    if (editingSku) {
      setProducts((current) =>
        current.map((product) =>
          product.sku === editingSku ? productData : product
        )
      );
      setSuccess("Product updated successfully.");
    } else {
      setProducts((current) => [...current, productData]);
      setSuccess("Product added successfully.");
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const confirmDelete = () => {
    setProducts((current) =>
      current.filter((product) => product.sku !== deleteSku)
    );
    setDeleteSku(null);
    setSuccess("Product deleted from this demo.");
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
          <header className="flex min-h-[72px] flex-wrap items-center gap-4 border-b border-[#dedbd8] bg-[#faf9f7] px-5 py-3 lg:px-7">
            <div className="flex h-[38px] w-full max-w-[415px] items-center rounded-md bg-[#f1f0ee] px-3">
              <Search size={15} className="shrink-0 text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button className="hidden h-[36px] items-center gap-2 rounded-md border border-[#dedbd8] bg-white px-4 text-sm shadow-sm sm:flex">
                <ShoppingBag size={15} />
                Main Store
                <ChevronDown size={15} />
              </button>

              <button className="relative rounded-md p-2 hover:bg-[#f1f0ee]">
                <Bell size={18} className="text-gray-700" />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#b27eb6]" />
              </button>

              <button
                onClick={openAddModal}
                className="flex h-[38px] items-center gap-2 rounded-md bg-[#b27eb6] px-4 text-sm text-white transition hover:bg-[#9f6ca4]"
              >
                <Plus size={16} />
                Quick action
              </button>
            </div>
          </header>

          <div className="px-5 pb-10 pt-8 lg:px-7">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-[30px] font-semibold tracking-tight">
                  Products
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                  Manage your boutique products, pricing and size variations.
                </p>
              </div>

              <button
                onClick={openAddModal}
                className="flex items-center gap-2 rounded-md bg-[#b27eb6] px-4 py-2.5 text-sm text-white transition hover:bg-[#9f6ca4]"
              >
                <Plus size={16} />
                Add product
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

            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total products</p>
                  <Package size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{products.length}</p>
                <p className="mt-1 text-xs text-gray-400">Product listings</p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Total stock units</p>
                  <Boxes size={19} className="text-[#b27eb6]" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{totalStock}</p>
                <p className="mt-1 text-xs text-gray-400">Across all sizes</p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Low stock</p>
                  <AlertTriangle size={19} className="text-amber-600" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{lowStockCount}</p>
                <p className="mt-1 text-xs text-gray-400">Products needing attention</p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">Out of stock</p>
                  <Package size={19} className="text-red-500" />
                </div>
                <p className="mt-3 text-2xl font-semibold">{outOfStockCount}</p>
                <p className="mt-1 text-xs text-gray-400">Unavailable products</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#e5e2df] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e2df] p-4">
                <div className="flex h-[38px] w-full max-w-[355px] items-center rounded-md border border-[#dedbd8] px-3">
                  <Search size={15} className="text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by product name or SKU..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="ml-2 w-full text-sm outline-none placeholder:text-gray-400"
                  />
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex h-[38px] items-center gap-2 rounded-md border border-[#dedbd8] px-3 text-sm hover:bg-gray-50"
                >
                  <Filter size={15} />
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
                      className="h-9 rounded-md border border-[#dedbd8] bg-white px-3 text-sm outline-none"
                    >
                      <option>All categories</option>
                      {categories.map((category) => (
                        <option key={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-gray-500">
                      Stock status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="h-9 rounded-md border border-[#dedbd8] bg-white px-3 text-sm outline-none"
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

              <div className="hidden overflow-x-auto md:block">
                <div className="grid min-w-[850px] grid-cols-[2.3fr_1.1fr_1fr_0.8fr_1fr_0.7fr] border-b border-[#e5e2df] px-5 py-4 text-xs font-medium text-gray-500">
                  <div>Product</div>
                  <div>Category</div>
                  <div>Price</div>
                  <div>Stock</div>
                  <div>Status</div>
                  <div>Actions</div>
                </div>

                {filteredProducts.map((product) => {
                  const stock = getTotalStock(product);
                  const status = getStatus(stock);

                  return (
                    <div
                      key={product.sku}
                      className="grid min-w-[850px] grid-cols-[2.3fr_1.1fr_1fr_0.8fr_1fr_0.7fr] items-center border-b border-[#e5e2df] px-5 py-4 last:border-b-0 hover:bg-[#fcfbfa]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#f1f0ee]">
                          <Package size={18} className="text-gray-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="mt-1 text-xs text-gray-400">{product.sku}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            {product.variants.length} variant(s)
                          </p>
                        </div>
                      </div>

                      <div className="text-sm text-gray-500">{product.category}</div>
                      <div className="text-sm">{formatPrice(product.price)}</div>
                      <div className="text-sm font-medium">{stock}</div>

                      <div>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs ${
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

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => openEditModal(product)}
                          title="Edit product"
                          className="text-gray-500 hover:text-[#9b649f]"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteSku(product.sku)}
                          title="Delete product"
                          className="text-gray-500 hover:text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="md:hidden">
                {filteredProducts.map((product) => {
                  const stock = getTotalStock(product);
                  const status = getStatus(stock);

                  return (
                    <div
                      key={product.sku}
                      className="border-b border-[#e5e2df] p-4 last:border-b-0"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#f1f0ee]">
                          <Package size={17} className="text-gray-500" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="mt-1 text-xs text-gray-400">{product.sku}</p>
                        </div>
                        <span className="rounded-full bg-[#f5e8f4] px-2 py-1 text-xs text-[#9b649f]">
                          {status}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-xs text-gray-400">Category</p>
                          <p className="mt-1">{product.category}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Price</p>
                          <p className="mt-1">{formatPrice(product.price)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Total stock</p>
                          <p className="mt-1">{stock}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-5">
                        <button
                          onClick={() => openEditModal(product)}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteSku(product.sku)}
                          className="flex items-center gap-2 text-sm text-red-500"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredProducts.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <Package size={30} className="mx-auto text-gray-300" />
                  <p className="mt-3 text-sm font-medium">No products found</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Try another search or change your filters.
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
                Showing {filteredProducts.length} of {products.length} products
              </div>
            </div>
          </div>
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#e5e2df] p-5">
              <div>
                <h2 className="text-lg font-semibold">
                  {editingSku ? "Edit product" : "Add new product"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter the product details and stock by size.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={saveProduct} className="space-y-5 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium">
                    Product name
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => updateForm("name", e.target.value)}
                    placeholder="e.g. Ivory Sculpted Blazer"
                    className="h-10 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">SKU</label>
                  <input
                    value={form.sku}
                    onChange={(e) => updateForm("sku", e.target.value)}
                    placeholder="e.g. AT-BLZ-006"
                    className="h-10 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => updateForm("category", e.target.value)}
                    className="h-10 w-full rounded-md border border-[#dedbd8] bg-white px-3 text-sm outline-none focus:border-[#b27eb6]"
                  >
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium">
                    Selling price (₦)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => updateForm("price", e.target.value)}
                    placeholder="e.g. 78500"
                    className="h-10 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Size and stock</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Enter each size and its available quantity.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addVariant}
                    className="flex items-center gap-1 text-xs font-medium text-[#9b649f] hover:underline"
                  >
                    <Plus size={14} />
                    Add size
                  </button>
                </div>

                <div className="space-y-2">
                  {form.variants.map((variant, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        value={variant.size}
                        onChange={(e) =>
                          updateVariant(index, "size", e.target.value)
                        }
                        placeholder="Size (e.g. M or 39)"
                        className="h-10 min-w-0 flex-1 rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                      />
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={variant.stock}
                        onChange={(e) =>
                          updateVariant(index, "stock", e.target.value)
                        }
                        placeholder="Quantity"
                        className="h-10 w-28 rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                      />
                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        disabled={form.variants.length === 1}
                        className="rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                        title="Remove size"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-[#e5e2df] pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-md border border-[#dedbd8] px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#b27eb6] px-5 py-2 text-sm text-white hover:bg-[#9f6ca4]"
                >
                  {editingSku ? "Save changes" : "Add product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteSku && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-[400px] rounded-xl bg-white p-6 shadow-xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-500">
              <Trash2 size={20} />
            </div>
            <h2 className="mt-4 text-lg font-semibold">Delete this product?</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              This will remove the product from the current demo list. This
              action cannot be undone here.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteSku(null)}
                className="rounded-md border border-[#dedbd8] px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-md bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
              >
                Delete product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
