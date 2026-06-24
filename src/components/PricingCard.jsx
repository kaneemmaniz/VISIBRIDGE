export default function PricingCard({ title, tagline, price, billing, features, popular, icon }) {
  return (
    <div
      className={`relative rounded-3xl p-8 flex flex-col h-full transition-all duration-300 ${
        popular
          ? "bg-gradient-to-br from-zinc-900 via-zinc-900 to-blue-950 text-white shadow-2xl shadow-blue-200 md:scale-105 md:-mt-4"
          : "bg-white border border-zinc-200 hover:border-zinc-300 hover:shadow-xl"
      }`}
    >
      {/* Glow for popular */}
      {popular && (
        <>
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-blue-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-purple-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
        </>
      )}

      {/* Best Offer badge */}
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
          </svg>
          MOST POPULAR
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full">
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
            popular
              ? "bg-white/10 text-white backdrop-blur-sm"
              : "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-200"
          }`}
        >
          {icon}
        </div>

        {/* Title */}
        <h3 className={`text-2xl font-black mb-1 ${popular ? "text-white" : "text-zinc-900"}`}>
          {title}
        </h3>
        <p className={`text-sm mb-6 ${popular ? "text-zinc-300" : "text-zinc-500"}`}>
          {tagline}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-1">
          <span className={`text-5xl font-black ${popular ? "text-white" : "text-zinc-900"}`}>
            ${price.toLocaleString()}
          </span>
          <span className={`text-sm font-medium ${popular ? "text-zinc-400" : "text-zinc-500"}`}>
            /mo
          </span>
        </div>
        <p className={`text-xs mb-8 ${popular ? "text-zinc-400" : "text-zinc-400"}`}>
          {billing === "yearly" ? "Billed annually" : "Billed monthly"}
        </p>

        {/* Features */}
        <div className={`pt-6 border-t mb-6 ${popular ? "border-white/10" : "border-zinc-100"}`}>
          <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${popular ? "text-zinc-400" : "text-zinc-500"}`}>
            What's included
          </p>
          <div className="flex flex-col gap-3">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                    feature.disabled
                      ? popular ? "bg-white/10" : "bg-zinc-100"
                      : popular ? "bg-green-400" : "bg-green-500"
                  }`}
                >
                  {feature.disabled ? (
                    <svg className={`w-2.5 h-2.5 ${popular ? "text-zinc-500" : "text-zinc-400"}`} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg className={`w-3 h-3 ${popular ? "text-zinc-900" : "text-white"}`} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span
                  className={
                    feature.disabled
                      ? popular ? "text-zinc-500 line-through" : "text-zinc-400 line-through"
                      : popular ? "text-zinc-200" : "text-zinc-700"
                  }
                >
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          className={`mt-auto w-full rounded-full py-3.5 font-semibold transition-all text-sm flex items-center justify-center gap-2 ${
            popular
              ? "bg-white text-zinc-900 hover:bg-blue-50 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              : "bg-zinc-900 text-white hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg"
          }`}
        >
          Choose Plan
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}