"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Is there a free trial available?",
    a: "Yes! We offer a 30-day free trial on all plans. No credit card required to get started — you can explore all features and decide what works best for you."
  },
  {
    q: "How can I add more emails to my account?",
    a: "You can add additional team members and email addresses from your account settings under 'Team Management'. Each plan includes a different number of seats — upgrade anytime if you need more."
  },
  {
    q: "Can I change plans or cancel my subscription at any time?",
    a: "Absolutely. You can upgrade, downgrade, or cancel your subscription at any time from your account dashboard. Changes take effect at the start of your next billing cycle."
  },
  {
    q: "How secure is my data with Visi.Bridge?",
    a: "We take security seriously. All data is encrypted in transit and at rest using industry-standard protocols. We're SOC 2 compliant and regularly audited by third-party security firms."
  },
  {
    q: "What is the uptime guarantee?",
    a: "We guarantee 99.9% uptime across all plans. Enterprise customers get an additional SLA with priority support and dedicated infrastructure."
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="max-w-4xl mx-auto px-6 md:px-10 py-20 md:py-24">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
          FAQ
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
          Frequently asked questions
        </h2>
        <p className="text-zinc-500 mt-3 text-base">
          Everything you need to know about the product and billing.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className={`rounded-2xl border transition-all duration-300 ${
              open === i
                ? "border-blue-200 bg-gradient-to-br from-blue-50/50 to-white shadow-md"
                : "border-zinc-200 hover:border-zinc-300 bg-white"
            }`}
          >
            <button
              className="w-full flex justify-between items-center text-left px-6 py-5"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className={`text-base md:text-lg font-bold pr-4 ${open === i ? "text-blue-700" : "text-zinc-900"}`}>
                {faq.q}
              </span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  open === i
                    ? "bg-blue-600 text-white rotate-180"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-zinc-600 text-sm md:text-base leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center p-8 bg-gradient-to-br from-zinc-50 to-white border border-zinc-100 rounded-2xl">
        <h3 className="text-xl font-black text-zinc-900 mb-2">Still have questions?</h3>
        <p className="text-zinc-500 text-sm mb-5">Can't find the answer you're looking for? Our team is here to help.</p>
        <a
          href="/contact"
          className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5"
        >
          Contact Support
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}