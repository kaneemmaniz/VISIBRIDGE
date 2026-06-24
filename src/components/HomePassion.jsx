export default function HomePassion() {
  const points = [
    "Enhances content strategy with influencer-generated content",
    "Builds long-term brand loyalty through ambassadorships",
    "Builds trust through authenticity and niche communities"
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
        
        {/* Left — image + floating card */}
        <div className="relative w-full lg:w-1/2">
          <div className="w-full h-[420px] md:h-[500px] rounded-3xl overflow-hidden relative shadow-2xl">
            <img 
              src="https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&w=800&h=600&fit=crop" 
              alt="Analytics workspace"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 via-transparent to-transparent" />
          </div>

          {/* Floating stats card */}
          <div className="absolute -bottom-6 -left-2 md:left-6 bg-white rounded-2xl shadow-2xl p-5 w-60 border border-zinc-100">
            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-bold text-zinc-800">Statistics</p>
              <span className="text-gray-400 text-xs">•••</span>
            </div>
            <p className="text-xs text-gray-500 mb-1">Total Income</p>
            <div className="flex items-baseline gap-2 mb-1">
              <p className="text-2xl font-black text-zinc-900">$7,020</p>
              <span className="text-green-500 text-xs font-bold bg-green-50 px-1.5 py-0.5 rounded">↑ 15%</span>
            </div>
            <p className="text-[10px] text-gray-400 mb-3">vs. last month</p>
            <div className="flex items-end gap-1 h-10 mb-4">
              {[60, 80, 100, 75, 90, 85, 70].map((h, i) => (
                <div key={i} style={{height: `${h}%`}} className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-sm" />
              ))}
            </div>
            <p className="text-xs text-gray-500 mb-1">Total Expense</p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-black text-zinc-900">$2,150</p>
              <span className="text-red-500 text-xs font-bold bg-red-50 px-1.5 py-0.5 rounded">↓ 10%</span>
            </div>
            <div className="flex items-end gap-1 h-8 mt-2">
              {[40, 55, 35, 50, 45, 60, 30].map((h, i) => (
                <div key={i} style={{height: `${h}%`}} className="flex-1 bg-blue-200 rounded-sm" />
              ))}
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div className="w-full lg:w-1/2">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            Performance focused
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight mb-6">
            A passion to increase{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">conversion & sales</span>
          </h2>
          <p className="text-zinc-500 text-base leading-relaxed mb-8">
            Track clicks, sales, and engagement rates. Gauge campaign success with data-driven clarity, all in real time.
          </p>
          <div className="flex flex-col gap-4">
            {points.map((point, i) => (
              <div key={i} className="flex items-start gap-3 group">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-green-500 transition-colors">
                  <svg className="w-3.5 h-3.5 text-green-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-zinc-700 text-base leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}