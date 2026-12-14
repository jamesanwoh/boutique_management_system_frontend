import Link from "next/link";

export default function AuthLayout({ children, mode = "login" }) {
  const isSignup = mode === "signup";

  return (
    <main className="min-h-screen bg-[#fdfcfb] lg:grid lg:grid-cols-2">
      {/* LEFT BLACK PANEL */}
      <section className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#171717] px-6 py-6 text-white sm:px-10 sm:py-8 lg:min-h-screen lg:px-12 lg:py-10 xl:px-16">
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -right-12 top-[30%] h-56 w-56 rounded-full border border-[#b27bb1]/30 sm:h-72 sm:w-72" />

        {/* Brand */}
        <Link
          href="/"
          className="relative z-10 flex w-fit items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center border border-white/30 bg-white text-xl font-semibold text-[#171717] sm:h-12 sm:w-12">
            A
          </div>

          <div>
            <p className="text-lg font-semibold tracking-[0.16em]">
              ATELIER
            </p>

            <p className="mt-0.5 text-[10px] tracking-[0.2em] text-white/50">
              BOUTIQUE MANAGEMENT
            </p>
          </div>
        </Link>

        {/* Main message */}
        <div className="relative z-10 my-8 max-w-xl lg:my-auto lg:py-16">
          <p className="mb-5 text-xs font-medium tracking-[0.25em] text-[#c9a2c8] sm:text-sm">
            {isSignup ? "YOUR NEXT CHAPTER" : "WELCOME BACK"}
          </p>

          <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
            {isSignup
              ? "Bring your boutique to life."
              : "Your boutique. Beautifully organized."}
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/60 sm:text-base">
            {isSignup
              ? "Create your workspace and bring your products, inventory, sales and customers together."
              : "Everything you need to manage your products, track sales and build lasting customer relationships."}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1.5 w-8 rounded-full bg-[#b27bb1]" />
            <span className="h-1.5 w-3 rounded-full bg-white/25" />
            <span className="h-1.5 w-3 rounded-full bg-white/25" />
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 hidden items-center justify-between text-xs text-white/40 sm:flex">
          <span>ATELIER · Victoria Island</span>
          <span>Made for your business.</span>
        </div>
      </section>

      {/* RIGHT FORM PANEL */}
      <section className="flex min-w-0 items-start justify-center px-5 py-10 sm:px-8 sm:py-12 lg:min-h-screen lg:items-center lg:px-10 lg:py-12 xl:px-16">
        <div className="w-full max-w-[520px]">{children}</div>
      </section>
    </main>
  );}