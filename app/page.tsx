
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Package,
  Users,
  ChartNoAxesCombined,
  Store,
  UserRoundCog,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ShoppingBag,
    title: "Point of Sale",
    description:
      "Process sales, manage transactions and deliver a smooth shopping experience.",
    number: "01",
  },
  {
    icon: Package,
    title: "Inventory Management",
    description:
      "Keep track of products, stock levels, sizes and availability in real time.",
    number: "02",
  },
  {
    icon: Users,
    title: "Customer Management",
    description:
      "Understand your customers, organize their information and build relationships.",
    number: "03",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business Reports",
    description:
      "Monitor sales, revenue and business performance with organized reports.",
    number: "04",
  },
  {
    icon: UserRoundCog,
    title: "Staff Management",
    description:
      "Organize your team, manage responsibilities and coordinate daily operations.",
    number: "05",
  },
  {
    icon: Store,
    title: "Branch Management",
    description:
      "Manage multiple boutique locations from one centralized platform.",
    number: "06",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#f8f7f5] text-[#171717]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f8f7f5]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center bg-[#171717] text-white">
              <span className="font-serif text-xl">A</span>
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-[0.22em]">
                ATELIER
              </h1>
              <p className="text-[9px] tracking-[0.25em] text-[#9b777f]">
                BOUTIQUE MANAGEMENT
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            <Link href="#home" className="text-sm text-[#555] transition hover:text-[#a47783]">
              Home
            </Link>
            <Link href="#about" className="text-sm text-[#555] transition hover:text-[#a47783]">
              About
            </Link>
            <Link href="#features" className="text-sm text-[#555] transition hover:text-[#a47783]">
              Features
            </Link>
            <Link href="#why-atelier" className="text-sm text-[#555] transition hover:text-[#a47783]">
              Why ATELIER
            </Link>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link
              href="/login"
              className="text-sm font-semibold transition hover:text-[#a47783]"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a47783]"
            >
              Get Started <ArrowUpRight size={16} />
            </Link>
          </div>

          <Link
            href="/login"
            className="bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white md:hidden"
          >
            Sign in
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">

          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#a47783]/20 bg-[#a47783]/5 px-4 py-2">
              <Sparkles size={14} className="text-[#a47783]" />
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8c6873]">
                THE FUTURE OF BOUTIQUE MANAGEMENT
              </span>
            </div>

            <h2 className="max-w-2xl font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Your Boutique.
              <br />
              Your Business.
              <br />
              <span className="italic text-[#a47783]">
                Beautifully Managed.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#77716e]">
              Take control of your boutique with one intelligent platform.
              Manage inventory, track sales, organize your team and grow
              your fashion business with confidence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="flex items-center gap-3 bg-[#171717] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#a47783]"
              >
                Get Started <ArrowRight size={17} />
              </Link>

              <Link
                href="#features"
                className="flex items-center gap-2 border border-[#ded9d4] px-7 py-4 text-sm font-semibold transition hover:border-[#a47783] hover:text-[#a47783]"
              >
                Explore Features
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-[#e8e3df] pt-7">
              <div>
                <p className="text-sm font-bold">All-in-One</p>
                <p className="mt-1 text-xs text-[#88817c]">Business management</p>
              </div>
              <div>
                <p className="text-sm font-bold">Real-Time</p>
                <p className="mt-1 text-xs text-[#88817c]">Business insights</p>
              </div>
              <div>
                <p className="text-sm font-bold">Organized</p>
                <p className="mt-1 text-xs text-[#88817c]">Daily operations</p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative">
            <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full bg-[#e7d7d8] blur-3xl" />

            <div
              className="relative min-h-[430px] overflow-hidden bg-cover bg-center sm:min-h-[540px]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85')",
              }}
            >
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-xs tracking-[0.3em] text-white/80">
                  ELEVATE YOUR BUSINESS
                </p>
                <h3 className="mt-3 font-serif text-4xl">
                  More than a boutique.
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  A better way to manage everything.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-3 max-w-[220px] border border-[#eee7e3] bg-white p-5 shadow-xl sm:-left-8">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0e5e7] text-[#a47783]">
                  <ChartNoAxesCombined size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold">Business Overview</p>
                  <p className="text-[10px] text-[#999]">One organized workspace</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#777]">
                Your products, sales and operations, all in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-10">

          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#a47783]">
              ABOUT ATELIER
            </p>

            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
              A smarter way to run your fashion business.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#77716e]">
              Running a boutique involves more than selling beautiful
              products. It takes organization, planning and the right
              tools to keep everything moving.
            </p>

            <p className="mt-5 text-base leading-8 text-[#77716e]">
              ATELIER brings your essential business operations together
              in one place, helping you manage your inventory, customers,
              employees, sales and branches with greater ease.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="bg-[#f8f7f5] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[#a47783]">
              WHAT WE OFFER
            </p>

            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              Everything your boutique needs.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#77716e]">
              Powerful tools designed to make managing your boutique
              simpler, smarter and more organized.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className="group border border-[#eae5e1] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#c9a8b0] hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#f3e9eb] text-[#a47783] transition group-hover:bg-[#171717] group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <span className="text-xs text-[#c5b9b5]">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#85807c]">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#a47783] transition group-hover:gap-4">
                    Explore <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY ATELIER */}
      <section id="why-atelier" className="bg-[#171717] py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-10">

          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#c49aa5]">
              WHY CHOOSE ATELIER
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
              Focus on your business.
              <span className="italic text-[#c49aa5]">
                {" "}We'll help organize the rest.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/60">
              Spend less time juggling business operations and more time
              focusing on your products, customers and business growth.
            </p>

            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-3 bg-white px-7 py-4 text-sm font-semibold text-[#171717] transition hover:bg-[#c49aa5]"
            >
              Start with ATELIER <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="space-y-7">
            {[
              "Centralized boutique management",
              "Organized inventory and sales records",
              "Simplified daily business operations",
              "Better visibility into business performance",
              "Tools for managing teams and branches",
            ].map((item) => (
              <div key={item} className="flex items-center gap-4 border-b border-white/10 pb-6">
                <CheckCircle2 className="shrink-0 text-[#c49aa5]" size={21} />
                <p className="text-sm text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#eee5e3] px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#a47783]">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
            Ready to elevate the way you manage your boutique?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#77716e]">
            Bring your boutique operations together and experience
            a more organized way to manage your business.
          </p>

          <Link
            href="/register"
            className="mt-9 inline-flex items-center gap-3 bg-[#171717] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#a47783]"
          >
            Create Your Account <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171717] px-6 py-14 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

            <div className="sm:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-white text-[#171717]">
                  <span className="font-serif text-xl">A</span>
                </div>
                <span className="text-xl font-bold tracking-[0.2em]">
                  ATELIER
                </span>
              </div>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
                A smarter, more organized way to manage your boutique
                and grow your fashion business.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Explore</h3>
              <div className="mt-5 flex flex-col gap-4 text-sm text-white/50">
                <Link href="#about" className="hover:text-white">About Us</Link>
                <Link href="#features" className="hover:text-white">Features</Link>
                <Link href="#why-atelier" className="hover:text-white">Why ATELIER</Link>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Account</h3>
              <div className="mt-5 flex flex-col gap-4 text-sm text-white/50">
                <Link href="/login" className="hover:text-white">Sign In</Link>
                <Link href="/register" className="hover:text-white">Create Account</Link>
                <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white">Terms of Service</Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/40 sm:flex-row">
            <p>© {new Date().getFullYear()} ATELIER. All rights reserved.</p>
            <p>Designed for better boutique management.</p>
          </div>

        </div>
      </footer>
    </main>
  );
}
