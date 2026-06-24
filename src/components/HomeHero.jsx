import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-8 pb-20">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-gradient-to-br from-pink-400 via-rose-300 to-orange-200 rounded-full blur-3xl opacity-60 -translate-x-1/4 -translate-y-1/4 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-gradient-to-bl from-yellow-200 via-orange-200 to-pink-100 rounded-full blur-3xl opacity-60 translate-x-1/4 -translate-y-1/4 pointer-events-none" />

      {/* Hero text */}
      <div className="relative z-10 text-center pt-12 md:pt-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md border border-zinc-200 px-4 py-1.5 rounded-full text-xs font-semibold text-zinc-700 mb-6 shadow-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Trusted by 15,000+ creators and brands
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-zinc-900 leading-[1.05] tracking-tight">
          Bridging the gap between your brand and{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">influencers</span>
          <span className="text-blue-600">.</span>
        </h1>

        <p className="text-zinc-500 mt-6 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Connect with trusted creators, launch smarter campaigns, and grow your brand faster — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link href="/get-started">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 mx-auto transition-all shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5">
              Let's get started
              <span className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </button>
          </Link>
          <Link href="/about">
            <button className="bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-800 px-8 py-4 rounded-full font-semibold transition-all hover:shadow-md">
              Learn more
            </button>
          </Link>
        </div>
      </div>

      {/* Dashboard mockup area */}
      <div className="relative z-10 mt-16 max-w-5xl mx-auto px-4 sm:px-6 h-72 sm:h-80">

        {/* Engagement Report */}
        <div className="absolute left-2 sm:left-6 bottom-0 bg-white rounded-2xl shadow-2xl p-4 w-48 sm:w-60 z-20 border border-zinc-100">
          <div className="flex justify-between items-center mb-2">
            <p className="text-xs font-bold text-zinc-800">Engagement Report</p>
            <span className="text-[10px] text-green-500 font-semibold bg-green-50 px-2 py-0.5 rounded-full">+12%</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-gray-500 mb-3">
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500 rounded-full" />My product</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-400 rounded-full" />Competitor</span>
          </div>
          <div className="flex items-end gap-1 h-16">
            {[30,50,70,45,65,85,55,75,40,60].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col gap-0.5 justify-end">
                <div style={{height: `${h}%`}} className="w-full bg-blue-500 rounded-t-sm" />
                <div style={{height: `${h * 0.5}%`}} className="w-full bg-red-300 rounded-t-sm" />
              </div>
            ))}
          </div>
          <p className="text-sm font-bold text-zinc-800 mt-2">820 <span className="text-[10px] text-gray-400 font-normal">engagements</span></p>
        </div>

        {/* Person image */}
        <div className="absolute right-4 sm:right-12 bottom-0 w-40 sm:w-60 md:w-72 h-52 sm:h-72 md:h-80 rounded-3xl overflow-hidden z-10 shadow-2xl">
          <img 
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&w=400&h=600&fit=crop" 
            alt="Professional collaboration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Customer Growth */}
        <div className="absolute right-2 sm:right-6 top-0 bg-white rounded-2xl shadow-2xl p-4 w-44 sm:w-52 z-20 border border-zinc-100">
          <p className="text-xs font-bold text-zinc-800 mb-3">Customer Growth</p>
          <div className="flex items-end justify-center gap-3 h-14">
            {[{a:55,b:35},{a:75,b:55},{a:90,b:80}].map((bar,i) => (
              <div key={i} className="flex gap-1 items-end">
                <div style={{height:`${bar.a}%`}} className="w-3 bg-blue-500 rounded-t-sm" />
                <div style={{height:`${bar.b}%`}} className="w-3 bg-red-400 rounded-t-sm" />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-gray-400 mt-2 px-1">
            <span>Jan</span><span>Feb</span><span>Mar</span>
          </div>
        </div>

        {/* Floating avatars */}
        <div className="absolute right-2 sm:right-4 top-32 flex flex-col gap-2 z-20">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&w=100&h=100&fit=crop" alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}