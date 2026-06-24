import Link from "next/link";

export default function HomeBlog() {
  const posts = [
    {
      img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&w=800&h=500&fit=crop",
      category: "Insight",
      categoryColor: "bg-blue-100 text-blue-700",
      title: "What makes an authentic employee profile, and why does it matter?",
      date: "Jan 30, 2024",
      author: "Albert Sans",
      readTime: "5 min read"
    },
    {
      img: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&w=800&h=500&fit=crop",
      category: "Strategy",
      categoryColor: "bg-purple-100 text-purple-700",
      title: "How to build a Kaylen relationship with a good company",
      date: "Jan 30, 2024",
      author: "Albert Sans",
      readTime: "7 min read"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
        <div>
          <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            Latest News
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
            Trending news from <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Visi.Bridge</span>
          </h2>
          <p className="text-zinc-500 mt-3 text-base">Fresh insights, tips, and stories to inspire your next campaign.</p>
        </div>
        <Link href="/blog">
          <button className="hidden md:flex items-center gap-2 text-zinc-900 font-semibold text-sm border-b-2 border-zinc-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-colors">
            View all articles
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </Link>
      </div>

      {/* Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post, i) => (
          <article key={i} className="group cursor-pointer">
            <div className="relative w-full h-64 md:h-72 rounded-2xl overflow-hidden mb-5 shadow-lg">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className={`${post.categoryColor} text-xs font-bold px-3 py-1.5 rounded-full shadow-sm`}>
                  {post.category}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
              <span className="font-medium">{post.date}</span>
              <span className="w-1 h-1 bg-zinc-300 rounded-full" />
              <span>{post.readTime}</span>
              <span className="w-1 h-1 bg-zinc-300 rounded-full" />
              <span>by <span className="text-zinc-700 font-semibold">{post.author}</span></span>
            </div>

            <h3 className="text-xl md:text-2xl font-black text-zinc-900 leading-snug group-hover:text-blue-600 transition-colors">
              {post.title}
            </h3>

            <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all">
              Read article
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile view-all */}
      <div className="md:hidden text-center mt-10">
        <Link href="/blog">
          <button className="inline-flex items-center gap-2 text-zinc-900 font-semibold text-sm border-b-2 border-zinc-900 pb-1">
            View all articles
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </Link>
      </div>
    </section>
  );
}