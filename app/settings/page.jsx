
"use client";

import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Store,
  Monitor,
  Bell,
  Save,
  CheckCircle2,
  RotateCcw,
  Receipt,
  Package,
  Clock,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import Sidebar from "@/components/Sidebar";

const defaultBusiness = {
  name: "ATELIER",
  currency: "NGN",
  timezone: "Africa/Lagos",
};

const defaultSettings = {
  lowStockThreshold: 5,
  taxRate: 0,
  receiptFooter: "Thank you for shopping with ATELIER.",
  printReceipt: true,
  managerApproval: true,
  lowStockAlerts: true,
  dailySalesSummary: true,
  everyNewSale: false,
  returnsRefunds: true,
};

export default function SettingsPage() {
  const [business, setBusiness] = useState(defaultBusiness);
  const [settings, setSettings] = useState(defaultSettings);

  const [businessMessage, setBusinessMessage] = useState("");
  const [settingsMessage, setSettingsMessage] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Load saved preferences from this browser.
  useEffect(() => {
    try {
      const savedBusiness = localStorage.getItem(
        "atelier-business-settings"
      );

      const savedSettings = localStorage.getItem(
        "atelier-app-settings"
      );

      if (savedBusiness) {
        setBusiness({
          ...defaultBusiness,
          ...JSON.parse(savedBusiness),
        });
      }

      if (savedSettings) {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(savedSettings),
        });
      }
    } catch (error) {
      console.error("Could not load settings:", error);
    } finally {
      setLoaded(true);
    }
  }, []);

  // Update business form fields.
  function handleBusinessChange(event) {
    const { name, value } = event.target;

    setBusiness((previous) => ({
      ...previous,
      [name]: value,
    }));

    setBusinessMessage("");
  }

  // Update general settings fields.
  function handleSettingsChange(event) {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
            ? value
            : value,
    }));

    setSettingsMessage("");
  }

  // Save business details on this device.
  function saveBusiness(event) {
    event.preventDefault();

    if (!business.name.trim()) {
      setBusinessMessage("Please enter your boutique name.");
      return;
    }

    try {
      localStorage.setItem(
        "atelier-business-settings",
        JSON.stringify({
          ...business,
          name: business.name.trim(),
        })
      );

      setBusinessMessage("Business details saved successfully.");
    } catch (error) {
      console.error("Could not save business details:", error);
      setBusinessMessage(
        "Could not save your details in this browser."
      );
    }
  }

  // Save POS, inventory, and notification settings.
  function saveSettings(event) {
    event.preventDefault();

    const threshold = Number(settings.lowStockThreshold);
    const taxRate = Number(settings.taxRate);

    if (
      settings.lowStockThreshold === "" ||
      !Number.isInteger(threshold) ||
      threshold < 0
    ) {
      setSettingsMessage(
        "Enter a whole number of zero or more for the low-stock threshold."
      );
      return;
    }

    if (
      settings.taxRate === "" ||
      !Number.isFinite(taxRate) ||
      taxRate < 0 ||
      taxRate > 100
    ) {
      setSettingsMessage(
        "Enter a tax rate between 0 and 100."
      );
      return;
    }

    try {
      localStorage.setItem(
        "atelier-app-settings",
        JSON.stringify({
          ...settings,
          lowStockThreshold: threshold,
          taxRate,
        })
      );

      setSettingsMessage("Settings saved successfully.");
    } catch (error) {
      console.error("Could not save settings:", error);
      setSettingsMessage(
        "Could not save settings in this browser."
      );
    }
  }

  // Restore the default general settings.
  function resetSettings() {
    setSettings({ ...defaultSettings });
    setSettingsMessage(
      "Defaults restored. Click Save settings to keep them."
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#e8e5e1] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#b27eb6] focus:ring-2 focus:ring-[#b27eb6]/10";

  const labelClass =
    "block text-sm font-medium text-[#44403c]";

  return (
    <div className="flex min-h-screen bg-[#f8f7f5] text-[#292524]">
      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">

          {/* PAGE HEADER */}

          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-[#8c8580]">
                <SettingsIcon size={16} />
                <span>Workspace</span>
              </div>

              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Settings
              </h1>

              <p className="mt-2 text-sm text-[#817a75]">
                Configure your boutique, point of sale and notifications.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#e9e5e2] bg-white px-4 py-2.5 text-sm text-[#625b56]">
              <ShieldCheck
                size={17}
                className="text-[#a77aa5]"
              />
              Main Store
            </div>
          </header>

          {!loaded ? (
            <div className="rounded-2xl border border-[#ece8e4] bg-white p-8 text-sm text-[#817a75]">
              Loading your settings...
            </div>
          ) : (
            <>
              {/* =====================================
                  BUSINESS DETAILS
              ===================================== */}

              <section className="mb-6 overflow-hidden rounded-2xl border border-[#ece8e4] bg-white shadow-sm">
                <div className="flex items-start gap-3 border-b border-[#f0edea] px-5 py-5 sm:px-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0e7ef] text-[#91648f]">
                    <Store size={20} />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">
                      Business
                    </h2>

                    <p className="mt-1 text-sm text-[#817a75]">
                      Shown on receipts and reports.
                    </p>
                  </div>
                </div>

                <form onSubmit={saveBusiness} className="p-5 sm:p-7">
                  <div className="grid gap-5 md:grid-cols-2">

                    {/* BOUTIQUE NAME */}

                    <div className="md:col-span-2">
                      <label
                        htmlFor="business-name"
                        className={labelClass}
                      >
                        Boutique name
                      </label>

                      <input
                        id="business-name"
                        name="name"
                        value={business.name}
                        onChange={handleBusinessChange}
                        className={inputClass}
                        placeholder="Enter boutique name"
                        required
                      />
                    </div>

                    {/* CURRENCY */}

                    <div>
                      <label
                        htmlFor="currency"
                        className={labelClass}
                      >
                        Currency
                      </label>

                      <select
                        id="currency"
                        name="currency"
                        value={business.currency}
                        onChange={handleBusinessChange}
                        className={inputClass}
                      >
                        <option value="NGN">
                          NGN — Nigerian naira (₦)
                        </option>
                        <option value="USD">
                          USD — US dollar ($)
                        </option>
                        <option value="GBP">
                          GBP — British pound (£)
                        </option>
                        <option value="EUR">
                          EUR — Euro (€)
                        </option>
                      </select>
                    </div>

                    {/* TIMEZONE */}

                    <div>
                      <label
                        htmlFor="timezone"
                        className={labelClass}
                      >
                        Timezone
                      </label>

                      <select
                        id="timezone"
                        name="timezone"
                        value={business.timezone}
                        onChange={handleBusinessChange}
                        className={inputClass}
                      >
                        <option value="Africa/Lagos">
                          Africa/Lagos (WAT)
                        </option>
                        <option value="Europe/London">
                          Europe/London
                        </option>
                        <option value="America/New_York">
                          America/New_York
                        </option>
                        <option value="UTC">
                          UTC
                        </option>
                      </select>
                    </div>
                  </div>

                  {businessMessage && (
                    <p
                      role="status"
                      className="mt-5 rounded-xl bg-[#f5eef5] p-3 text-sm text-[#80547e]"
                    >
                      {businessMessage}
                    </p>
                  )}

                  <div className="mt-7 flex justify-end border-t border-[#f0edea] pt-5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#292524] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#44403c]"
                    >
                      <Save size={16} />
                      Save business details
                    </button>
                  </div>
                </form>
              </section>

              {/* =====================================
                  POS AND INVENTORY
              ===================================== */}

              <section className="mb-6 overflow-hidden rounded-2xl border border-[#ece8e4] bg-white shadow-sm">
                <div className="flex items-start gap-3 border-b border-[#f0edea] px-5 py-5 sm:px-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0e7ef] text-[#91648f]">
                    <Monitor size={20} />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">
                      Point of sale &amp; inventory
                    </h2>

                    <p className="mt-1 text-sm text-[#817a75]">
                      Saved on this device.
                    </p>
                  </div>
                </div>

                <form onSubmit={saveSettings} className="p-5 sm:p-7">
                  <div className="grid gap-5 md:grid-cols-2">

                    {/* LOW STOCK */}

                    <div>
                      <label
                        htmlFor="low-stock"
                        className={labelClass}
                      >
                        <span className="flex items-center gap-2">
                          <Package size={16} className="text-[#a77aa5]" />
                          Low-stock threshold (units)
                        </span>
                      </label>

                      <input
                        id="low-stock"
                        name="lowStockThreshold"
                        type="number"
                        min="0"
                        step="1"
                        value={settings.lowStockThreshold}
                        onChange={handleSettingsChange}
                        className={inputClass}
                        required
                      />

                      <p className="mt-2 text-xs text-[#96908a]">
                        Alert when stock falls below this quantity.
                      </p>
                    </div>

                    {/* TAX RATE */}

                    <div>
                      <label
                        htmlFor="tax-rate"
                        className={labelClass}
                      >
                        <span className="flex items-center gap-2">
                          <Wallet size={16} className="text-[#a77aa5]" />
                          Default tax rate (%)
                        </span>
                      </label>

                      <input
                        id="tax-rate"
                        name="taxRate"
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={settings.taxRate}
                        onChange={handleSettingsChange}
                        className={inputClass}
                        required
                      />

                      <p className="mt-2 text-xs text-[#96908a]">
                        Configure the default rate for new sales.
                      </p>
                    </div>

                    {/* RECEIPT FOOTER */}

                    <div className="md:col-span-2">
                      <label
                        htmlFor="receipt-footer"
                        className={labelClass}
                      >
                        <span className="flex items-center gap-2">
                          <Receipt size={16} className="text-[#a77aa5]" />
                          Receipt footer message
                        </span>
                      </label>

                      <textarea
                        id="receipt-footer"
                        name="receiptFooter"
                        value={settings.receiptFooter}
                        onChange={handleSettingsChange}
                        rows={3}
                        maxLength={250}
                        className={inputClass}
                        placeholder="Enter a message for the bottom of receipts"
                      />

                      <p className="mt-1 text-right text-xs text-[#96908a]">
                        {settings.receiptFooter.length}/250 characters
                      </p>
                    </div>
                  </div>

                  {/* POS OPTIONS */}

                  <div className="mt-6 divide-y divide-[#f0edea] border-t border-[#f0edea]">

                    <ToggleRow
                      icon={<Receipt size={18} />}
                      title="Print receipt after payment"
                      description="Open the print dialog when a sale completes."
                      name="printReceipt"
                      checked={settings.printReceipt}
                      onChange={handleSettingsChange}
                    />

                    <ToggleRow
                      icon={<ShieldCheck size={18} />}
                      title="Manager approval for discounts"
                      description="Sales staff need a manager to apply discounts."
                      name="managerApproval"
                      checked={settings.managerApproval}
                      onChange={handleSettingsChange}
                    />
                  </div>

                  {/* SETTINGS FEEDBACK */}

                  {settingsMessage && (
                    <p
                      role="status"
                      className="mt-5 rounded-xl bg-[#f5eef5] p-3 text-sm text-[#80547e]"
                    >
                      {settingsMessage}
                    </p>
                  )}

                  {/* SAVE SETTINGS */}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0edea] pt-5">
                    <button
                      type="button"
                      onClick={resetSettings}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#e8e5e1] px-4 py-3 text-sm font-medium text-[#625b56] transition hover:bg-[#f8f7f5]"
                    >
                      <RotateCcw size={16} />
                      Restore defaults
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#292524] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#44403c]"
                    >
                      <Save size={16} />
                      Save settings
                    </button>
                  </div>
                </form>
              </section>

              {/* =====================================
                  NOTIFICATIONS
              ===================================== */}

              <section className="overflow-hidden rounded-2xl border border-[#ece8e4] bg-white shadow-sm">
                <div className="flex items-start gap-3 border-b border-[#f0edea] px-5 py-5 sm:px-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0e7ef] text-[#91648f]">
                    <Bell size={20} />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">
                      Notifications
                    </h2>

                    <p className="mt-1 text-sm text-[#817a75]">
                      Choose what you’re alerted about.
                    </p>
                  </div>
                </div>

                <form onSubmit={saveSettings} className="p-5 sm:p-7">
                  <div className="divide-y divide-[#f0edea]">

                    <ToggleRow
                      icon={<Package size={18} />}
                      title="Low-stock alerts"
                      description="When a variant falls below the threshold."
                      name="lowStockAlerts"
                      checked={settings.lowStockAlerts}
                      onChange={handleSettingsChange}
                    />

                    <ToggleRow
                      icon={<Clock size={18} />}
                      title="Daily sales summary"
                      description="A recap of takings at close of day."
                      name="dailySalesSummary"
                      checked={settings.dailySalesSummary}
                      onChange={handleSettingsChange}
                    />

                    <ToggleRow
                      icon={<Receipt size={18} />}
                      title="Every new sale"
                      description="Notify me for each completed transaction."
                      name="everyNewSale"
                      checked={settings.everyNewSale}
                      onChange={handleSettingsChange}
                    />

                    <ToggleRow
                      icon={<RotateCcw size={18} />}
                      title="Returns & refunds"
                      description="When an item is returned or refunded."
                      name="returnsRefunds"
                      checked={settings.returnsRefunds}
                      onChange={handleSettingsChange}
                    />
                  </div>

                  {settingsMessage && (
                    <p
                      role="status"
                      className="mt-5 rounded-xl bg-[#f5eef5] p-3 text-sm text-[#80547e]"
                    >
                      {settingsMessage}
                    </p>
                  )}

                  <div className="mt-7 flex justify-end border-t border-[#f0edea] pt-5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#292524] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#44403c]"
                    >
                      <Save size={16} />
                      Save settings
                    </button>
                  </div>
                </form>
              </section>

              {/* FOOTER */}

              <footer className="py-6 text-center text-xs text-[#a8a29e]">
                ATELIER · Store Management
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

// ========================================
// REUSABLE TOGGLE ROW
// ========================================

function ToggleRow({
  icon,
  title,
  description,
  name,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-5">
      <div className="flex min-w-0 items-start gap-3">
        <div className="mt-0.5 shrink-0 text-[#a77aa5]">
          {icon}
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-medium text-[#292524]">
            {title}
          </h3>

          <p className="mt-1 text-sm leading-5 text-[#817a75]">
            {description}
          </p>
        </div>
      </div>

      <label className="relative inline-flex shrink-0 cursor-pointer items-center">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />

        <span className="h-6 w-11 rounded-full bg-[#dedad6] transition-colors peer-checked:bg-[#b27eb6] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#a77aa5]" />

        <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />

        <span className="sr-only">{title}</span>
      </label>
    </div>
  );
}
