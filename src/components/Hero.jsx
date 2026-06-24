"use client";
import Link from "next/link";

export default function Hero({ billing, setBilling }) {
  return (
    <section className="relative pt-16 pb-20 text-center overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-pink-200 via-orange-100 to-transparent rounded-full blur-3xl opacity-60 -translate-x-1/3 -translate-y-1/4 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-blue-100 via-cyan-50 to-transparent rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 text-sm text-zinc-500 mb-8">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-zinc-900 font-medium">Pricing</span>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-6">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
          </svg>
          Pricing plans
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 max-w-4xl mx-auto leading-[1.05] tracking-tight">
          Choose a plan for a more{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            advanced business
          </span>
        </h1>

        <p className="text-zinc-500 mt-6 text-base md:text-lg max-w-xl mx-auto">
          Simple, transparent pricing that grows with you. No hidden fees, cancel anytime.
        </p>

        {/* Billing toggle */}
        <div className="mt-10 inline-flex items-center bg-zinc-100 p-1 rounded-full">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
              billing === "monthly"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
              billing === "yearly"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            Annual
            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Save 20%
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}