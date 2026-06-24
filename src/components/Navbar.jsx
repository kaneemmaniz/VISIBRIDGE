"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/pricing", label: "Pricing" },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-lg shadow-sm" : "bg-transparent"}`}>
      <div className="flex justify-between items-center px-4 sm:px-6 md:px-10 py-4 max-w-7xl mx-auto">
        <Link href="/" className="text-xl md:text-2xl font-black text-zinc-900 tracking-tight">
          Visi<span className="text-blue-600">.</span>Bridge
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 items-center text-sm text-zinc-700">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-blue-600 transition-colors font-medium">
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="bg-zinc-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-1">
            Contact Us
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>

        {/* Mobile burger */}
        <button onClick={() => setOpen(true)} className="md:hidden text-zinc-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 bg-white z-50 md:hidden animate-in fade-in duration-200">
          <div className="flex justify-between items-center px-4 py-4">
            <Link href="/" className="text-xl font-black">Visi<span className="text-blue-600">.</span>Bridge</Link>
            <button onClick={() => setOpen(false)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex flex-col px-6 gap-6 mt-10 text-lg">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-zinc-800 font-medium">{l.label}</Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="bg-zinc-900 text-white px-5 py-3 rounded-full font-semibold text-center mt-4">
              Contact Us →
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}