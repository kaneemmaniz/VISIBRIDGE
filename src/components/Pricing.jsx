import PricingCard from "./PricingCard";

const features = [
  "Unlimited Upload",
  "Advanced Statistic",
  "Profile Badge",
  "Access to the community",
  "History of all Liked Photos",
  "Directory Listing",
  "Customize Your Profile",
  "Display Your Workshops",
];

export default function Pricing({ billing }) {
  const plans = [
    {
      title: "Starter",
      tagline: "For individuals just getting started",
      monthly: 100,
      yearly: 80,
      features: features.map((text, i) => ({ text, disabled: i >= 5 })),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "Popular",
      tagline: "Best for growing teams and brands",
      monthly: 1400,
      yearly: 1120,
      popular: true,
      features: features.map((text) => ({ text, disabled: false })),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
    },
    {
      title: "Enterprise",
      tagline: "For large teams with custom needs",
      monthly: 2100,
      yearly: 1680,
      features: features.map((text) => ({ text, disabled: false })),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => (
          <PricingCard
            key={plan.title}
            title={plan.title}
            tagline={plan.tagline}
            price={billing === "yearly" ? plan.yearly : plan.monthly}
            billing={billing}
            features={plan.features}
            popular={plan.popular}
            icon={plan.icon}
          />
        ))}
      </div>

      {/* Trust line */}
      <div className="mt-16 text-center text-sm text-zinc-500">
        <p>✓ 30-day money-back guarantee &nbsp; ✓ Cancel anytime &nbsp; ✓ Secure payments</p>
      </div>
    </section>
  );
}