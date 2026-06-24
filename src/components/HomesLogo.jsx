export default function HomesLogo() {
  const logos = [
    { name: "Airbnb", color: "#FF5A5F", className: "font-bold" },
    { name: "amazon", color: "#FF9900", className: "font-bold lowercase" },
    { name: "FedEx", color: "#4D148C", className: "font-bold italic" },
    { name: "Microsoft", color: "#737373", className: "font-semibold" },
    { name: "Google", color: "#4285F4", className: "font-medium" },
    { name: "OLA", color: "#9CC227", className: "font-black" },
    { name: "Walmart", color: "#0071CE", className: "font-bold" },
    { name: "OYO", color: "#EE2738", className: "font-black" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start mb-14">
        <div className="md:w-1/2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
            Lift your business to new heights with our influencer marketing services
          </h2>
        </div>
        <div className="md:w-1/2 md:pt-4">
          <p className="text-zinc-500 text-base leading-relaxed">
            We help customer-facing teams in small and medium-sized businesses create rewarding, long-lasting credibility with their audiences.
          </p>
        </div>
      </div>

      {/* Logos grid */}
      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* Left counter */}
        <div className="md:w-1/4">
          <p className="text-5xl md:text-6xl font-black text-zinc-900">290<span className="text-blue-600">+</span></p>
          <p className="text-zinc-500 text-sm mt-2 max-w-[180px] leading-relaxed">
            Big companies trust us with their influencer marketing.
          </p>
        </div>

        {/* Logos */}
        <div className="md:w-3/4 grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8">
          {logos.map((logo, i) => (
            <div 
              key={i} 
              className="group flex items-center justify-center h-16 px-4 rounded-xl bg-gradient-to-br from-zinc-50 to-white border border-zinc-100 hover:border-zinc-200 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <span 
                className={`text-xl md:text-2xl tracking-tight transition-all ${logo.className}`}
                style={{ color: logo.color }}
              >
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}