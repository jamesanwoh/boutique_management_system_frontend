
"use client";

import { useState, useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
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
  Settings,
  LogOut,
  MoreHorizontal,
  UserRound,
  X,
  ShieldCheck,
  BarChart3,
  MoreVertical,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Point of Sale", icon: ScanLine, href: "/pos" },
  { name: "Products", icon: ShoppingBag, href: "/products" },
  { name: "Inventory", icon: Boxes, href: "/inventory" },
  { name: "Sales", icon: Receipt, href: "/sales" },
  { name: "Customers", icon: Users, href: "/customers" },
  { name: "Expenses", icon: Wallet, href: "/expenses" },
  { name: "Staff", icon: UserRoundCog, href: "/staff" },
  { name: "Suppliers", icon: Truck, href: "/suppliers" },
  { name: "Branches", icon: Building2, href: "/branches" },
  { name: "Reports", icon: BarChart3, href: "/reports" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [openMenu, setOpenMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false); 
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: globalThis.MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close logout modal with Escape
  useEffect(() => {
    if (!showLogoutModal || isLoggingOut) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowLogoutModal(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showLogoutModal, isLoggingOut]);

  // Open logout confirmation
  function handleLogoutClick() {
    setOpenMenu(false);
    setShowLogoutModal(true);
  }

  // Confirm logout
  async function handleConfirmLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      // Temporary logout simulation.
      // We will connect this to Laravel's logout endpoint
      // when the authentication flow is confirmed.

      await new Promise((resolve) => setTimeout(resolve, 1000));

      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      setIsLoggingOut(false);
    }
  }

  function handleBackdropClick(
    event: MouseEvent<HTMLDivElement>
  ) {
    if (
      event.target === event.currentTarget &&
      !isLoggingOut
    ) {
      setShowLogoutModal(false);
    }
  }

  return (
    <>
      <aside className="hidden w-[238px] shrink-0 bg-[#151515] text-white md:flex md:flex-col">

        {/* BRAND */}
        <div className="flex h-[79px] items-center border-b border-[#292929] px-5">
          <div className="flex h-[34px] w-[34px] items-center justify-center border border-[#444] text-sm">
            A
          </div>

          <div className="ml-3">
            <h1 className="text-[15px] font-semibold">
              ATELIER
            </h1>

            <p className="mt-1 text-[11px] text-[#888]">
              Victoria Island
            </p>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 overflow-y-auto px-4 pt-5">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                href={item.href}
                key={item.name}
                aria-current={isActive ? "page" : undefined}
                className={`mb-1 flex h-[41px] items-center gap-3 rounded-md px-3 text-[13px] transition ${
                  isActive
                    ? "bg-[#b27eb6] text-white"
                    : "text-[#aaa] hover:bg-[#242424] hover:text-white"
                }`}
              >
                <Icon size={16} strokeWidth={1.7} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* PROFILE AREA */}
        <div
          ref={menuRef}
          className="relative border-t border-[#292929] p-4"
        >
          {/* PROFILE POPUP */}
          {openMenu && (
            <div className="absolute bottom-[76px] left-3 right-3 z-50 overflow-hidden rounded-lg border border-[#333] bg-[#222] p-1 shadow-2xl">

              <Link
                href="/profile"
                onClick={() => setOpenMenu(false)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-[12px] text-[#ddd] transition hover:bg-[#303030]"
              >
                <UserRound size={16} />
                <span>Profile</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => setOpenMenu(false)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-[12px] text-[#ddd] transition hover:bg-[#303030]"
              >
                <Settings size={15} />
                <span>Settings</span>
              </Link>

              <button
                type="button"
                onClick={() => setShowMoreMenu((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-[12px] text-[#ddd] transition hover:bg-[#303030]"
              >
                <span className="flex items-center gap-3">
                  <MoreVertical size={15} />
                  More
                </span>

                <span className="text-[#888]">
                  {showMoreMenu ? "−" : "+"}
                </span>
              </button>

              {showMoreMenu && (
              <div className="ml-8 mt-1 space-y-1 border-l border-[#444] pl-3">

                <Link
                  href="/activity-log"
                  onClick={() => {
                    setOpenMenu(false);
                    setShowMoreMenu(false);
                  }}
                  className="block rounded-md px-3 py-2 text-[11px] text-[#aaa] hover:bg-[#303030] hover:text-white"
                >
                  Activity Log
                </Link>

                <Link
                  href="/help"
                  onClick={() => {
                    setOpenMenu(false);
                    setShowMoreMenu(false);
                  }}
                  className="block rounded-md px-3 py-2 text-[11px] text-[#aaa] hover:bg-[#303030] hover:text-white"
                >
                  Help & Support
                </Link>

                <Link
                  href="/documentation"
                  onClick={() => {
                    setOpenMenu(false);
                    setShowMoreMenu(false);
                  }}
                  className="block rounded-md px-3 py-2 text-[11px] text-[#aaa] hover:bg-[#303030] hover:text-white"
                >
                  Documentation
                </Link>

              </div>
            )}

              <div className="my-1 border-t border-[#353535]" />

              {/* LOGOUT */}
              <button
                type="button"
                onClick={handleLogoutClick}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-[12px] text-[#e5a0a0] transition hover:bg-[#382525]"
              >
                <LogOut size={15} />
                <span>Log out</span>
              </button>
            </div>
          )}

          {/* PROFILE BUTTON */}
          <button
            type="button"
            onClick={() => setOpenMenu((prev) => !prev)}
            aria-expanded={openMenu}
            aria-haspopup="true"
            className="flex w-full items-center rounded-md p-1 text-left transition hover:bg-[#202020]"
          >
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#b27eb6] text-[11px]">
              AO
            </div>

            <div className="ml-3 flex-1">
              <p className="text-[12px] font-medium">
                Amara Okafor
              </p>

              <p className="mt-1 text-[11px] text-[#858585]">
                Owner
              </p>
            </div>

            <MoreHorizontal
              size={17}
              className={`text-[#aaa] transition-transform ${
                openMenu ? "rotate-90" : ""
              }`}
            />
          </button>
        </div>
      </aside>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          onMouseDown={handleBackdropClick}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-[#333] bg-[#191919] text-white shadow-2xl"
          >
            {/* MODAL HEADER */}
            <div className="flex items-start justify-between border-b border-[#303030] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#553636] bg-[#352323]">
                  <LogOut
                    size={20}
                    className="text-[#e5a0a0]"
                  />
                </div>

                <div>
                  <h2
                    id="logout-title"
                    className="text-[16px] font-semibold"
                  >
                    Log out of ATELIER?
                  </h2>

                  <p className="mt-1 text-[12px] text-[#929292]">
                    Confirm before ending your session.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={isLoggingOut}
                onClick={() => setShowLogoutModal(false)}
                aria-label="Close logout dialog"
                className="rounded-lg p-1.5 text-[#888] transition hover:bg-[#303030] hover:text-white disabled:opacity-40"
              >
                <X size={18} />
              </button>
            </div>

            {/* MODAL BODY */}
            <div className="px-6 py-5">
              <div className="flex gap-3 rounded-xl border border-[#303030] bg-[#202020] p-3.5">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#b27eb6]"
                />

                <p className="text-[12px] leading-5 text-[#b5b5b5]">
                  Are you sure you want to log out? You can
                  stay signed in and continue managing your
                  store.
                </p>
              </div>

              {/* MODAL BUTTONS */}
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  disabled={isLoggingOut}
                  onClick={() => setShowLogoutModal(false)}
                  className="rounded-lg border border-[#3b3b3b] px-4 py-2.5 text-[12px] font-medium text-[#ddd] transition hover:bg-[#292929] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Stay signed in
                </button>

                <button
                  type="button"
                  disabled={isLoggingOut}
                  onClick={handleConfirmLogout}
                  className="flex min-w-[115px] items-center justify-center gap-2 rounded-lg bg-[#b27eb6] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#9d68a2] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoggingOut && (
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  )}

                  {isLoggingOut
                    ? "Logging out..."
                    : "Log out"}
                </button>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="border-t border-[#303030] px-6 py-3">
              <p className="text-center text-[10px] text-[#777]">
                ATELIER · Store Management
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
