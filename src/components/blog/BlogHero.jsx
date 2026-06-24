"use client";
import { useState } from "react";
import Link from "next/link";

const tabs = ["View all", "Design", "Articles", "Product", "Software Development", "Customer Success"];

export default function BlogHero({ onTabChange }) {
  const [active, setActive] = useState("View all");

  return (
    <section className="relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-pink-200 via-orange-100 to-transparent rounded-full blur-3xl opacity-50 -translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100 via-cyan-50 to-transparent rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-zinc-900 font-medium">Blog</span>
        </div>

        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-6">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
          Fresh from our team
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 mb-8 leading-[1.05] tracking-tight">
          Activity &{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Updates</span>
        </h1>

        <div className="flex items-start gap-5 mb-12 max-w-3xl">
          <div className="w-12 h-px bg-zinc-300 mt-4 flex-shrink-0 hidden md:block" />
          <p className="text-lg md:text-xl text-zinc-600 leading-relaxed">
            Our biggest challenge is making sure we're always designing and building products that will help you run your business better.
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-md mb-10">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-11 pr-4 py-3 bg-white/70 backdrop-blur border border-zinc-200 rounded-full text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition"
            />
          </div>
        </div>

        {/* Category tabs — PILL STYLE */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                active === tab
                  ? "bg-zinc-900 text-white shadow-lg"
                  : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}