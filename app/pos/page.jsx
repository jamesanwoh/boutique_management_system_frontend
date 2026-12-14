
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  ShoppingBag,
  Search,
  Bell,
  Plus,
  Package,
  Minus,
  Trash2,
  X,
  CreditCard,
  Banknote,
  UserRound,
  Receipt,
  CheckCircle2,
  Shirt,
  Printer,
} from "lucide-react";

const initialProducts = [
  {
    id: "PRD-001",
    name: "Ivory Sculpted Blazer",
    price: 78500,
    hasSizes: true,
    variants: [
      { size: "S", stock: 2 },
      { size: "M", stock: 4 },
      { size: "L", stock: 3 },
      { size: "XL", stock: 3 },
    ],
  },
  {
    id: "PRD-002",
    name: "Mauve Satin Midi",
    price: 62000,
    hasSizes: true,
    variants: [
      { size: "S", stock: 2 },
      { size: "M", stock: 3 },
      { size: "L", stock: 3 },
    ],
  },
  {
    id: "PRD-003",
    name: "Noir Structured Tote",
    price: 54000,
    hasSizes: false,
    variants: [{ size: "One Size", stock: 15 }],
  },
  {
    id: "PRD-004",
    name: "Champagne Silk Shirt",
    price: 45500,
    hasSizes: true,
    variants: [
      { size: "S", stock: 2 },
      { size: "M", stock: 3 },
      { size: "L", stock: 3 },
      { size: "XL", stock: 2 },
    ],
  },
  {
    id: "PRD-005",
    name: "Classic Black Heels",
    price: 39000,
    hasSizes: true,
    variants: [
      { size: "37", stock: 1 },
      { size: "38", stock: 2 },
      { size: "39", stock: 1 },
      { size: "40", stock: 1 },
      { size: "41", stock: 1 },
    ],
  },
];

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export default function POSPage() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [discount, setDiscount] = useState("0");
  const [customer, setCustomer] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [amountPaid, setAmountPaid] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");

  const [showPayment, setShowPayment] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [message, setMessage] = useState("");

  const [receiptDetails, setReceiptDetails] = useState(null);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.id.toLowerCase().includes(term)
    );
  }, [products, search]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discountAmount = Math.min(
    subtotal,
    Math.max(0, Number(discount) || 0)
  );

  const total = subtotal - discountAmount;

  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const paid = Math.max(0, Number(amountPaid) || 0);
  const change = Math.max(0, paid - total);

  const availableStock = (product) =>
    product.variants.reduce(
      (sum, variant) => sum + variant.stock,
      0
    );

  function getCartQuantity(productId, size) {
    const item = cart.find(
      (entry) =>
        entry.id === productId && entry.size === size
    );

    return item ? item.quantity : 0;
  }

  function openProduct(product) {
    setMessage("");

    if (!product.hasSizes) {
      addToCart(product, "One Size");
      return;
    }

    setSelectedProduct(product);
    setSelectedSize("");
  }

  function addToCart(product, size) {
    const variant = product.variants.find(
      (entry) => entry.size === size
    );

    if (!variant) return;

    const existingQuantity = getCartQuantity(
      product.id,
      size
    );

    if (existingQuantity >= variant.stock) {
      setMessage(`Only ${variant.stock} unit(s) of size ${size} are available.`);
      return;
    }

    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) =>
          item.id === product.id && item.size === size
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          size,
          quantity: 1,
        },
      ];
    });

    setSelectedProduct(null);
    setSelectedSize("");
    setMessage("");
  }

  function updateQuantity(productId, size, amount) {
    const product = products.find(
      (entry) => entry.id === productId
    );

    const variant = product?.variants.find(
      (entry) => entry.size === size
    );

    if (!variant) return;

    setCart((currentCart) =>
      currentCart
        .map((item) => {
          if (
            item.id !== productId ||
            item.size !== size
          ) {
            return item;
          }

          const nextQuantity = item.quantity + amount;

          if (nextQuantity > variant.stock) {
            setMessage(
              `Only ${variant.stock} unit(s) of size ${size} are available.`
            );
            return item;
          }

          return { ...item, quantity: nextQuantity };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId, size) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) =>
          !(item.id === productId && item.size === size)
      )
    );

    setMessage("");
  }

  function clearSale() {
    setCart([]);
    setDiscount("0");
    setAmountPaid("");
    setCustomer("");
    setMessage("");
    setShowPayment(false);
    setShowReceipt(false);
    setReceiptDetails(null);
  }

  function openPayment() {
    if (cart.length === 0) {
      setMessage("Add a product before proceeding to payment.");
      return;
    }

    setMessage("");
    setAmountPaid("");
    setShowPayment(true);
  }

  function handleCheckout(event) {
    event.preventDefault();

    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    if (paymentMethod === "cash" && paid < total) {
      setMessage("The amount received must cover the total.");
      return;
    }

    // DEMO ONLY:
    // This creates a local receipt preview.
    // It does not process a payment or save a sale.
    // The Laravel API must verify prices and stock
    // before a real transaction can be completed.

    setReceiptDetails({
      customer: customer.trim() || "Walk-in customer",
      items: cart.map((item) => ({ ...item })),
      subtotal,
      discount: discountAmount,
      total,
      paymentMethod,
      amountPaid: paymentMethod === "cash" ? paid : total,
      change: paymentMethod === "cash" ? change : 0,
      date: new Date().toLocaleString("en-NG"),
    });

    setShowPayment(false);
    setShowReceipt(true);
    setMessage("");
  }

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#171717]">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1">
          {/* HEADER */}
          <header className="flex min-h-[72px] flex-wrap items-center gap-4 border-b border-[#dedbd8] bg-[#faf9f7] px-4 py-4 sm:px-7">
            <div className="flex h-[40px] min-w-[180px] flex-1 items-center rounded-md bg-[#f1f0ee] px-3 sm:max-w-[415px]">
              <Search size={16} className="shrink-0 text-gray-500" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products or product ID..."
                aria-label="Search products"
                className="ml-2 w-full bg-transparent text-sm outline-none"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-gray-500 hover:text-black"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="ml-auto flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-md border border-[#dedbd8] bg-white px-3 py-2 text-sm sm:flex">
                <ShoppingBag size={15} />
                Main Store
              </div>

              <button
                type="button"
                aria-label="Notifications"
                className="rounded-md p-2 text-gray-700 hover:bg-[#f1f0ee]"
              >
                <Bell size={18} />
              </button>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <div className="px-4 py-6 sm:px-7 sm:pt-8">
            <div className="mb-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#a16aa5]">
                ATELIER RETAIL
              </p>

              <h1 className="mt-2 text-2xl font-semibold sm:text-[32px]">
                Point of Sale
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Create a sale, select product variants and prepare customer payments.
              </p>
            </div>

            {/* SUMMARY CARDS */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-[#e5e2df] bg-white p-4">
                <p className="text-sm text-gray-500">Products available</p>
                <p className="mt-2 text-2xl font-semibold">
                  {products.length}
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-4">
                <p className="text-sm text-gray-500">Items in cart</p>
                <p className="mt-2 text-2xl font-semibold">
                  {itemCount}
                </p>
              </div>

              <div className="rounded-lg border border-[#e5e2df] bg-white p-4">
                <p className="text-sm text-gray-500">Current total</p>
                <p className="mt-2 text-2xl font-semibold">
                  {formatMoney(total)}
                </p>
              </div>
            </div>

            {message && (
              <div
                role="status"
                className="mb-5 flex items-start gap-2 rounded-md border border-[#e6cce8] bg-[#fbf4fc] p-3 text-sm text-[#704675]"
              >
                <span className="flex-1">{message}</span>

                <button
                  type="button"
                  onClick={() => setMessage("")}
                  aria-label="Dismiss message"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
              {/* PRODUCTS */}
              <section className="min-w-0 rounded-lg border border-[#e5e2df] bg-white p-4 sm:p-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold">Products</h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Select a product to add it to the current sale.
                    </p>
                  </div>

                  <span className="rounded-full bg-[#f1f0ee] px-3 py-1 text-xs text-gray-600">
                    {filteredProducts.length} found
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                  {filteredProducts.map((product) => {
                    const stock = availableStock(product);
                    const outOfStock = stock === 0;

                    return (
                      <button
                        type="button"
                        key={product.id}
                        disabled={outOfStock}
                        onClick={() => openProduct(product)}
                        className="rounded-lg border border-[#e5e2df] p-4 text-left transition hover:border-[#b27eb6] hover:bg-[#fdfafd] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="mb-4 flex items-start justify-between gap-2">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#f1f0ee]">
                            <Package size={18} className="text-gray-500" />
                          </div>

                          <span className="rounded bg-[#f6f5f3] px-2 py-1 text-[10px] text-gray-500">
                            {product.id}
                          </span>
                        </div>

                        <p className="text-sm font-medium">
                          {product.name}
                        </p>

                        <p className="mt-2 text-sm font-semibold">
                          {formatMoney(product.price)}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="text-xs text-gray-500">
                            Stock: {stock}
                          </span>

                          <span className="flex items-center gap-1 text-xs font-medium text-[#9b659f]">
                            <Plus size={13} />
                            {product.hasSizes ? "Choose size" : "Add"}
                          </span>
                        </div>

                        {product.hasSizes && (
                          <p className="mt-2 text-[11px] text-gray-400">
                            Sizes: {product.variants.map((v) => v.size).join(", ")}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="py-12 text-center">
                    <Package size={30} className="mx-auto text-gray-400" />

                    <p className="mt-3 text-sm font-medium">
                      No products found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Try a different name or product ID.
                    </p>
                  </div>
                )}
              </section>

              {/* CURRENT SALE */}
              <section className="min-w-0 rounded-lg border border-[#e5e2df] bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">Current Sale</h2>

                  <span className="rounded-full bg-[#f1f0ee] px-2.5 py-1 text-xs">
                    {itemCount} items
                  </span>
                </div>

                {/* CUSTOMER */}
                <label className="mt-5 flex items-center gap-2 text-xs font-medium text-gray-600">
                  <UserRound size={15} />
                  Customer
                </label>

                <input
                  type="text"
                  value={customer}
                  onChange={(event) => setCustomer(event.target.value)}
                  placeholder="Customer name (optional)"
                  className="mt-2 h-10 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                />

                {/* CART ITEMS */}
                <div className="mt-5 space-y-4">
                  {cart.map((item) => (
                    <div
                      key={`${item.id}-${item.size}`}
                      className="border-t border-[#e5e2df] pt-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#f1f0ee]">
                          <Shirt size={17} className="text-gray-500" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {item.id} · Size: {item.size}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {formatMoney(item.price)} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id, item.size)
                          }
                          aria-label={`Remove ${item.name}, size ${item.size}`}
                          className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex items-center rounded-md border border-[#dedbd8]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.size, -1)
                            }
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#f5f4f2]"
                          >
                            <Minus size={13} />
                          </button>

                          <span className="flex h-8 min-w-8 items-center justify-center border-x border-[#dedbd8] px-2 text-sm">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.size, 1)
                            }
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#f5f4f2]"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <p className="text-sm font-semibold">
                          {formatMoney(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {cart.length === 0 && (
                  <div className="mt-5 rounded-lg border border-dashed border-[#dedbd8] py-8 text-center">
                    <ShoppingBag
                      size={26}
                      className="mx-auto text-gray-400"
                    />

                    <p className="mt-3 text-sm font-medium">
                      Your cart is empty
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Choose a product to get started.
                    </p>
                  </div>
                )}

                {/* DISCOUNT */}
                <div className="mt-5 border-t border-[#e5e2df] pt-4">
                  <label
                    htmlFor="discount"
                    className="text-sm text-gray-500"
                  >
                    Discount (₦)
                  </label>

                  <input
                    id="discount"
                    type="number"
                    min="0"
                    max={subtotal}
                    step="1"
                    value={discount}
                    onChange={(event) =>
                      setDiscount(event.target.value)
                    }
                    className="mt-2 h-10 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                  />
                </div>

                {/* TOTALS */}
                <div className="mt-5 space-y-3 border-t border-[#e5e2df] pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span>{formatMoney(subtotal)}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Discount</span>
                    <span>-{formatMoney(discountAmount)}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#e5e2df] pt-4">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-semibold">
                      {formatMoney(total)}
                    </span>
                  </div>
                </div>

                {/* ACTIONS */}
                <button
                  type="button"
                  onClick={openPayment}
                  disabled={cart.length === 0}
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#b27eb6] text-sm font-medium text-white transition hover:bg-[#a56ca9] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <CreditCard size={16} />
                  Proceed to payment
                </button>

                <button
                  type="button"
                  onClick={clearSale}
                  disabled={cart.length === 0}
                  className="mt-2 h-10 w-full rounded-md border border-[#dedbd8] text-sm text-gray-600 transition hover:bg-[#f8f7f5] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Clear sale
                </button>
              </section>
            </div>
          </div>
        </main>
      </div>

      {/* SIZE SELECTION DIALOG */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProduct(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-title"
            className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="size-title" className="text-lg font-semibold">
                  Select a size
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {selectedProduct.name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close size selection"
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {selectedProduct.variants.map((variant) => {
                const inCart = getCartQuantity(
                  selectedProduct.id,
                  variant.size
                );

                const remaining = variant.stock - inCart;
                const unavailable = remaining <= 0;

                return (
                  <button
                    type="button"
                    key={variant.size}
                    disabled={unavailable}
                    onClick={() => setSelectedSize(variant.size)}
                    className={`rounded-lg border p-3 text-center transition ${
                      selectedSize === variant.size
                        ? "border-[#b27eb6] bg-[#fbf4fc] text-[#85508a]"
                        : "border-[#dedbd8] hover:border-[#b27eb6]"
                    } disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    <span className="block text-sm font-semibold">
                      {variant.size}
                    </span>

                    <span className="mt-1 block text-[10px] text-gray-500">
                      {unavailable ? "Unavailable" : `${remaining} left`}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!selectedSize}
              onClick={() =>
                addToCart(selectedProduct, selectedSize)
              }
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#b27eb6] text-sm font-medium text-white hover:bg-[#a56ca9] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} />
              Add to sale
            </button>
          </div>
        </div>
      )}

      {/* PAYMENT DIALOG */}
      {showPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowPayment(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-title"
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-5 shadow-xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="payment-title" className="text-xl font-semibold">
                  Complete Sale
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Review the amount and payment method.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPayment(false)}
                aria-label="Close payment dialog"
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 rounded-lg bg-[#f8f7f5] p-4">
              <p className="text-sm text-gray-500">Amount due</p>

              <p className="mt-1 text-3xl font-semibold">
                {formatMoney(total)}
              </p>

              <p className="mt-2 text-xs text-gray-500">
                {itemCount} item(s) · {customer.trim() || "Walk-in customer"}
              </p>
            </div>

            <form onSubmit={handleCheckout} className="mt-5 space-y-4">
              <fieldset>
                <legend className="mb-2 text-sm font-medium">
                  Payment method
                </legend>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`flex flex-col items-center justify-center gap-2 rounded-md border p-3 text-xs ${
                      paymentMethod === "cash"
                        ? "border-[#b27eb6] bg-[#fbf4fc] text-[#85508a]"
                        : "border-[#dedbd8] hover:bg-gray-50"
                    }`}
                  >
                    <Banknote size={19} />
                    Cash
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("transfer")}
                    className={`flex flex-col items-center justify-center gap-2 rounded-md border p-3 text-xs ${
                      paymentMethod === "transfer"
                        ? "border-[#b27eb6] bg-[#fbf4fc] text-[#85508a]"
                        : "border-[#dedbd8] hover:bg-gray-50"
                    }`}
                  >
                    <CreditCard size={19} />
                    Transfer
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex flex-col items-center justify-center gap-2 rounded-md border p-3 text-xs ${
                      paymentMethod === "card"
                        ? "border-[#b27eb6] bg-[#fbf4fc] text-[#85508a]"
                        : "border-[#dedbd8] hover:bg-gray-50"
                    }`}
                  >
                    <CreditCard size={19} />
                    Card
                  </button>
                </div>
              </fieldset>

              {paymentMethod === "cash" && (
                <div>
                  <label
                    htmlFor="amount-paid"
                    className="text-sm font-medium"
                  >
                    Amount received (₦)
                  </label>

                  <input
                    id="amount-paid"
                    type="number"
                    min="0"
                    step="1"
                    value={amountPaid}
                    onChange={(event) =>
                      setAmountPaid(event.target.value)
                    }
                    placeholder="Enter amount received"
                    required
                    className="mt-2 h-11 w-full rounded-md border border-[#dedbd8] px-3 text-sm outline-none focus:border-[#b27eb6]"
                  />

                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-gray-500">Change due</span>

                    <span className="font-semibold">
                      {formatMoney(change)}
                    </span>
                  </div>
                </div>
              )}

              {message && (
                <p role="status" className="text-sm text-red-600">
                  {message}
                </p>
              )}

              <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Demo mode: no payment will be processed and no sale will be saved.
              </div>

              <button
                type="submit"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#b27eb6] text-sm font-medium text-white hover:bg-[#a56ca9]"
              >
                <Receipt size={16} />
                Preview demo receipt
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowPayment(false);
                  setMessage("");
                }}
                className="h-10 w-full rounded-md border border-[#dedbd8] text-sm text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DEMO RECEIPT PREVIEW */}
      {showReceipt && receiptDetails && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowReceipt(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="receipt-title"
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-5 shadow-xl sm:p-6"
          >
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f6edf7]">
                <CheckCircle2 size={25} className="text-[#a16aa5]" />
              </div>

              <h2 id="receipt-title" className="mt-3 text-xl font-semibold">
                Demo Receipt Preview
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                This is a preview, not a completed transaction.
              </p>
            </div>

            <div className="mt-5 border-y border-dashed border-[#dedbd8] py-4 text-center">
              <h3 className="text-lg font-semibold tracking-[0.2em]">
                ATELIER
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Boutique Management System
              </p>

              <p className="mt-3 text-xs text-gray-500">
                DEMO RECEIPT · NOT A REAL SALE
              </p>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Customer</span>
                <span className="font-medium text-right">
                  {receiptDetails.customer}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Date</span>
                <span className="text-right">
                  {receiptDetails.date}
                </span>
              </div>
            </div>

            <div className="mt-5 border-y border-[#dedbd8] py-4">
              <p className="mb-3 text-sm font-semibold">Items purchased</p>

              <div className="space-y-3">
                {receiptDetails.items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{item.name}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.size} · Qty {item.quantity}
                      </p>
                    </div>

                    <p className="shrink-0 font-medium">
                      {formatMoney(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatMoney(receiptDetails.subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Discount</span>
                <span>-{formatMoney(receiptDetails.discount)}</span>
              </div>

              <div className="flex justify-between border-t border-[#dedbd8] pt-3 text-base font-semibold">
                <span>Total</span>
                <span>{formatMoney(receiptDetails.total)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Payment method</span>
                <span className="capitalize">
                  {receiptDetails.paymentMethod}
                </span>
              </div>

              {receiptDetails.paymentMethod === "cash" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Amount received</span>
                    <span>{formatMoney(receiptDetails.amountPaid)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Change</span>
                    <span>{formatMoney(receiptDetails.change)}</span>
                  </div>
                </>
              )}
            </div>

            <div className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
              This receipt is generated from sample frontend data. It is not proof of payment and has not been saved to the business records.
            </div>

            <button
              type="button"
              onClick={() => {
                setShowReceipt(false);
                setReceiptDetails(null);
                setMessage("Demo receipt closed. No sale was recorded.");
              }}
              className="mt-4 h-11 w-full rounded-md bg-[#b27eb6] text-sm font-medium text-white hover:bg-[#a56ca9]"
            >
              Close receipt preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
