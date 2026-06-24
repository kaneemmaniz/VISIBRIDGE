"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import HomeCTAFooter from "@/components/HomeCTAFooter";

export default function Page() {
  const [billing, setBilling] = useState("monthly");

  return (
    <main className="bg-white min-h-screen font-sans">
      <Navbar />
      <Hero billing={billing} setBilling={setBilling} />
      <Pricing billing={billing} />
      <FAQ />
      <HomeCTAFooter />
    </main>
  );
}