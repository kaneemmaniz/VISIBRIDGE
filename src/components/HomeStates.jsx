export default function HomeStates() {
  const stats = [
    { value: "15k+", label: "Influencer collaborations", color: "from-blue-600 to-indigo-600" },
    { value: "15+", label: "Active brand partners", color: "from-purple-600 to-pink-600" },
    { value: "50+", label: "Creative team members", color: "from-orange-500 to-red-500" },
    { value: "100+", label: "Platform integrations", color: "from-green-500 to-emerald-600" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 mb-16">
        {stats.map((s, i) => (
          <div key={i} className="relative group">
            {i > 0 && <div className="absolute -left-2 top-2 w-px h-16 bg-gradient-to-b from-transparent via-zinc-200 to-transparent hidden md:block" />}
            <div className="pl-2">
              <p className={`text-5xl md:text-6xl font-black bg-gradient-to-br ${s.color} bg-clip-text text-transparent`}>
                {s.value}
              </p>
              <p className="text-zinc-500 text-sm mt-2 max-w-[160px] leading-snug">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Team photo */}
      <div className="w-full h-[400px] md:h-[480px] rounded-3xl overflow-hidden relative shadow-2xl group">
        <img 
          src="https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&w=1600&h=800&fit=crop" 
          alt="Growing community"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/30 to-transparent" />
        
        <div className="absolute bottom-8 left-8 right-8 md:left-10 md:right-auto md:max-w-md">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">Live community</span>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-zinc-900 mb-2">Join Our Growing Community</h3>
            <p className="text-sm text-zinc-600 mb-4">Connect with 15,000+ influencers and brands worldwide.</p>
            <button className="bg-zinc-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg flex items-center gap-2">
              Join now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}