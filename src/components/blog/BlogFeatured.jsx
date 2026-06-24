const featured = [
  {
    img: "https://picsum.photos/seed/feat1/800/500",
    category: "Research",
    title: "How to ask when doing User Research",
    desc: "The story is that you want to make an application for buying and selling goods on the market. During user research, what do you think you will ask people?",
    date: "Jan 28, 2024",
    readTime: "6 min"
  },
  {
    img: "https://picsum.photos/seed/feat2/800/500",
    category: "Engineering",
    title: "How we perform long-running tasks using AWS services",
    desc: "Webflow is a web design tool as well as a hosting platform and CMS all in one. While you may be familiar with all of these, they are usually entirely separate tools.",
    date: "Jan 25, 2024",
    readTime: "9 min"
  }
];

const bottom = [
  {
    img: "https://picsum.photos/seed/bottom3/700/400",
    category: "Design",
    title: "Layout Exploration — Simple exercise but big effect",
    desc: "Make alternatives or other options for the design we are making. For example, we are creating a website design with testimonial sections.",
    date: "Jan 22, 2024",
    readTime: "5 min"
  },
  {
    img: "https://picsum.photos/seed/bottom4/700/400",
    category: "Tools",
    title: "Webflow Breaks the Coding Barrier",
    desc: "Webflow is a web design tool, hosting platform, and CMS all in one. While you may be familiar with these individually, they're usually separate tools.",
    date: "Jan 20, 2024",
    readTime: "7 min"
  }
];

function Card({ item }) {
  return (
    <article className="group cursor-pointer">
      <div className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden mb-5 shadow-2xl">
        <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur text-zinc-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            {item.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="flex items-center gap-3 text-xs text-zinc-400 mb-3">
        <span className="font-medium">{item.date}</span>
        <span className="w-1 h-1 bg-zinc-600 rounded-full" />
        <span>{item.readTime} read</span>
      </div>

      <h3 className="text-xl md:text-2xl font-black text-white mb-3 leading-snug group-hover:text-blue-300 transition-colors">
        {item.title}
      </h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
    </article>
  );
}

export default function BlogFeatured() {
  return (
    <section className="relative bg-gradient-to-br from-zinc-900 via-zinc-900 to-blue-950 overflow-hidden">
      {/* Glows matching CTA */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
        backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold mb-4 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Featured
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white">Editor's Picks</h2>
            <p className="text-zinc-400 text-sm md:text-base mt-2">Hand-curated stories from our team.</p>
          </div>
          <a href="#" className="text-sm font-semibold text-white hover:text-blue-300 flex items-center gap-1 transition-colors w-fit">
            All featured
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {featured.map((item, i) => <Card key={i} item={item} />)}
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bottom.map((item, i) => <Card key={i} item={item} />)}
        </div>
      </div>
    </section>
  );
}