export default function HomeCollaborate() {
  const cards = [
    {
      img: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&w=400&h=300&fit=crop",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
      ),
      iconBg: "bg-blue-100 text-blue-600",
      title: "Drive Higher Engagement",
      desc: "Influencer content often outperforms brand-owned media in likes, shares, and comments — thanks to the personal connection creators have with their followers."
    },
    {
      img: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&w=400&h=300&fit=crop",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
      ),
      iconBg: "bg-purple-100 text-purple-600",
      title: "Expand Reach to Targeted Audiences",
      desc: "Influencers have established credibility with their audiences. When they recommend a product, it's perceived as a genuine endorsement — not a traditional ad."
    },
    {
      img: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&w=400&h=300&fit=crop",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857" /></svg>
      ),
      iconBg: "bg-orange-100 text-orange-600",
      title: "Support Long-Term Brand Loyalty",
      desc: "Ongoing partnerships with influencers evolve into brand ambassadorships, building deeper emotional connections between the brand and its audience."
    },
    {
      img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&w=400&h=300&fit=crop",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
      ),
      iconBg: "bg-green-100 text-green-600",
      title: "Grow Your Business Faster",
      desc: "Influencers allow brands to tap into niche communities — fitness enthusiasts, tech geeks, eco-conscious consumers — boosting exposure to highly relevant segments."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
          Our Process
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 leading-[1.05] mb-6">
          Discover. Collaborate. <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Grow!</span>
        </h2>
        <p className="text-zinc-500 text-base leading-relaxed max-w-xl">
          Build meaningful, lasting relationships — understand needs, spot opportunities, and solve problems faster than ever.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {cards.map((card, i) => (
          <div key={i} className="flex flex-col sm:flex-row gap-5 items-start group">
            {/* Image */}
            <div className="relative w-full sm:w-48 h-40 sm:h-36 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg">
              <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className={`absolute top-3 right-3 w-9 h-9 ${card.iconBg} rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm`}>
                {card.icon}
              </div>
            </div>

            {/* Text */}
            <div className="flex-1">
              <h3 className="text-xl font-black text-zinc-900 mb-2 group-hover:text-blue-600 transition-colors">{card.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}