const posts = [
  {
    date: "Jan 30, 2024",
    readTime: "5 min read",
    author: "Albert Sans",
    category: "Insight",
    categoryColor: "bg-blue-100 text-blue-700",
    title: "Practice making User Flow",
    desc: "In this article, we'll cover how to create user flows that actually work.",
    img: "https://picsum.photos/seed/blog1/600/400"
  },
  {
    date: "Jan 30, 2024",
    readTime: "7 min read",
    author: "Albert Sans",
    category: "Design",
    categoryColor: "bg-purple-100 text-purple-700",
    title: "Overview of the Design Principles",
    desc: "What are Design Principles? To understand them, we first discuss the principles.",
    img: "https://picsum.photos/seed/blog2/600/400"
  },
  {
    date: "Jan 30, 2024",
    readTime: "4 min read",
    author: "Albert Sans",
    category: "Tutorial",
    categoryColor: "bg-orange-100 text-orange-700",
    title: "Using Grid in website design",
    desc: 'Andi: "What\'s the grid like?" Toni: "Like below..." Learn how grids transform your layouts.',
    img: "https://picsum.photos/seed/blog3/600/400"
  }
];

export default function BlogCards() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-black text-zinc-900">Trending</h2>
        <a href="#" className="text-sm font-semibold text-zinc-600 hover:text-blue-600 flex items-center gap-1 transition-colors">
          View all
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <article key={i} className="group cursor-pointer">
            <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-5 shadow-md">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className={`${post.categoryColor} text-xs font-bold px-3 py-1.5 rounded-full shadow-sm`}>
                  {post.category}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
              <span className="font-medium">{post.date}</span>
              <span className="w-1 h-1 bg-zinc-300 rounded-full" />
              <span>{post.readTime}</span>
              <span className="w-1 h-1 bg-zinc-300 rounded-full" />
              <span>by <span className="text-zinc-700 font-semibold">{post.author}</span></span>
            </div>

            <h3 className="text-xl font-black text-zinc-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
              {post.title}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed">{post.desc}</p>

            <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
              Read article
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}