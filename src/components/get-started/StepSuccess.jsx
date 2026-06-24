"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function StepSuccess({ data }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  return (
    <div className={`w-full max-w-md text-center transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50">
        {/* Animated checkmark */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full animate-pulse opacity-30" />
          <div className="relative w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-200">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-black mb-2">Welcome aboard{data.name && `, ${data.name.split(" ")[0]}`}! 🎉</h1>
        <p className="text-gray-500 text-sm mb-8">
          Your inflan account is ready. Start exploring brands, building partnerships, and growing your influence.
        </p>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-100 rounded-xl p-4 mb-6 text-left">
          <p className="text-[11px] font-bold text-orange-700 uppercase tracking-wider mb-1">Account Summary</p>
          <p className="text-sm text-zinc-700"><span className="text-gray-400">Email:</span> {data.email}</p>
          <p className="text-sm text-zinc-700"><span className="text-gray-400">Plan:</span> <span className="capitalize font-semibold">{data.plan || "Pro"}</span></p>
          <p className="text-sm text-zinc-700"><span className="text-gray-400">Socials:</span> {Object.keys(data.socials || {}).length} connected</p>
        </div>

        <div className="flex flex-col gap-2">
          <Link href="/">
            <button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-3 rounded-lg text-sm shadow-md shadow-orange-200 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
              Go to Dashboard
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </Link>
          <Link href="/">
            <button className="w-full border border-gray-200 text-zinc-700 font-semibold py-3 rounded-lg text-sm hover:bg-gray-50 transition-all">
              Back to home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}