"use client";
import { useState } from "react";

const plans = [
  {
    id: "free",
    name: "Free Trial",
    price: 0,
    tagline: "Try everything for 30 days",
    features: ["5 brand connections", "Basic analytics", "Email support"],
    color: "border-gray-200",
  },
  {
    id: "pro",
    name: "Pro",
    price: 49,
    tagline: "For growing creators",
    features: ["Unlimited connections", "Advanced analytics", "Priority support", "Custom profile", "Verified badge"],
    popular: true,
    color: "border-orange-400",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 199,
    tagline: "For teams and agencies",
    features: ["Everything in Pro", "Team management", "API access", "Dedicated manager", "Custom integrations"],
    color: "border-gray-200",
  },
];

export default function StepPlan({ data, update, onNext, onBack }) {
  const [selected, setSelected] = useState(data.plan || "pro");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    update({ plan: selected });
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    onNext();
  };

  return (
    <div className="w-full max-w-3xl">
      <div className="text-center mb-5">
        <h1 className="text-2xl font-black">Choose your plan</h1>
        <p className="text-gray-400 text-xs mt-1">You can change or cancel anytime.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {plans.map((plan) => {
          const isSelected = selected === plan.id;
          return (
            <button
              key={plan.id}
              onClick={() => setSelected(plan.id)}
              className={`relative text-left p-5 rounded-xl border-2 transition-all ${
                isSelected
                  ? "border-orange-500 bg-gradient-to-br from-orange-50/50 to-white shadow-lg shadow-orange-100"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2 right-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                  POPULAR
                </div>
              )}

              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-black text-zinc-900">{plan.name}</h3>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? "border-orange-500 bg-orange-500" : "border-gray-300"}`}>
                  {isSelected && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>}
                </div>
              </div>

              <p className="text-[11px] text-gray-500 mb-3">{plan.tagline}</p>

              <div className="mb-3">
                <span className="text-2xl font-black text-zinc-900">${plan.price}</span>
                <span className="text-xs text-gray-400">/mo</span>
              </div>

              <ul className="space-y-1.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-[11px] text-zinc-700">
                    <svg className="w-3 h-3 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 mt-5 max-w-md mx-auto">
        <button
          onClick={onBack}
          className="px-5 py-2.5 border border-gray-200 rounded-lg text-sm font-semibold text-zinc-700 hover:bg-gray-50 transition-all"
        >
          ← Back
        </button>
        <button
          onClick={handleContinue}
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-2.5 rounded-lg text-sm shadow-md shadow-orange-200 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" /></svg> Creating your account...</>
          ) : (
            <>Complete signup <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></>
          )}
        </button>
      </div>
    </div>
  );
}