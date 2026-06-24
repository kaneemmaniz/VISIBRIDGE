export default function HomeDarkFeatures() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Build Authentic Partnerships",
      desc: "Collaborate directly with creators to tell your brand story in a way that resonates."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Real-Time Performance Tracking",
      desc: "Track ROI with powerful analytics and actionable insights, updated live."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: "Hassle-Free Campaign Management",
      desc: "From contracts to approvals, everything lives in one streamlined place."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Secure Payments, Simplified",
      desc: "Pay influencers with built-in escrow protection and automated invoicing."
    }
  ];

  return (
    <section className="bg-zinc-900 text-white px-6 md:px-10 py-24 relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-blue-300 mb-6">
          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
          Why Visi.Bridge
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight max-w-3xl mb-6">
          Visi.Bridge helps brands drive{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">authentic engagement</span>, expand visibility, and increase conversions.
        </h2>
        <p className="text-zinc-400 text-base max-w-xl mb-20 leading-relaxed">
          Our platform offers the tools needed for brands to track sales, engagement rates, and more—gauging campaign success with data-driven clarity.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {features.map((f, i) => (
            <div key={i} className="group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white mb-5 shadow-lg shadow-blue-900/40 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-3 group-hover:text-blue-300 transition-colors">{f.title}</h3>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}