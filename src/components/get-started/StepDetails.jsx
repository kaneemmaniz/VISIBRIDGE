"use client";
import { useState } from "react";

export default function StepDetails({ data, update, onNext }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    onNext();
  };

  return (
    <div className="w-full max-w-[420px]">
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black">Create an account</h1>
          <p className="text-gray-400 text-xs mt-1">Start your <span className="text-orange-500 font-medium">30-day free trial</span></p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1 block">I am a...</label>
            <select 
              value={data.category}
              onChange={(e) => update({ category: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
            >
              <option>Influencer looking for brands</option>
              <option>Brand looking for influencers</option>
              <option>Agency</option>
              <option>Content Creator</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Full Name *</label>
            <input 
              required 
              value={data.name}
              onChange={(e) => update({ name: e.target.value })}
              placeholder="John Doe"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Email *</label>
            <input 
              type="email" required
              value={data.email}
              onChange={(e) => update({ email: e.target.value })}
              placeholder="you@example.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Password *</label>
            <input 
              type="password" required
              value={data.password}
              onChange={(e) => update({ password: e.target.value })}
              placeholder="••••••••"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Location</label>
            <select 
              value={data.location}
              onChange={(e) => update({ location: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none transition-all"
            >
              <option>Nigeria</option><option>United States</option><option>United Kingdom</option><option>Canada</option>
            </select>
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-2.5 rounded-lg text-sm shadow-md shadow-orange-200 hover:shadow-lg hover:-translate-y-0.5 transition-all mt-2 flex items-center justify-center gap-2"
          >
            {loading ? "Continuing..." : <>Continue <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></>}
          </button>
        </form>
      </div>
    </div>
  );
}