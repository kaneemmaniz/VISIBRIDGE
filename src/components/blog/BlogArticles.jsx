const articles = [
  {
    img: "https://picsum.photos/seed/art1/600/400",
    category: "Career",
    categoryColor: "bg-green-100 text-green-700",
    title: "List of UX Designer Portfolio / Case Studies where you can make money",
    desc: "Here are some portfolios and case studies from UX Designers you can use as references for creating your own portfolio.",
    date: "Jan 18, 2024",
    readTime: "8 min"
  },
  {
    img: "https://picsum.photos/seed/art2/600/400",
    category: "Insight",
    categoryColor: "bg-blue-100 text-blue-700",
    title: "Skyrocketing in the Designing Career, Why Not?",
    desc: "Ever thought of jumping into the world of design as a career? If not, you may want to look at what the word 'design' actually means.",
    date: "Jan 15, 2024",
    readTime: "6 min"
  },
  {
    img: "https://picsum.photos/seed/art3/600/400",
    category: "UI/UX",
    categoryColor: "bg-purple-100 text-purple-700",
    title: "Elements that may be missed when designing the UI",
    desc: "An article that talks about the little elements that are often overlooked when designing user interfaces.",
    date: "Jan 12, 2024",
    readTime: "4 min"
  }
];

export default function BlogArticles() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            From the blog
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
            Articles
          </h2>
          <p className="text-zinc-500 text-base mt-2 max-w-md">
            Complex tech decoded by engineers, business trends analyzed by experts.
          </p>
        </div>
        <a href="#" className="text-sm font-semibold text-zinc-900 hover:text-blue-600 flex items-center gap-1 border-b-2 border-zinc-900 hover:border-blue-600 pb-1 w-fit transition-colors">
          Browse all articles
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article, i) => (
          <article key={i} className="group flex flex-col">
            <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-5 shadow-md">
              <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className={`${article.categoryColor} text-xs font-bold px-3 py-1.5 rounded-full shadow-sm`}>
                  {article.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
              <span className="font-medium">{article.date}</span>
              <span className="w-1 h-1 bg-zinc-300 rounded-full" />
              <span>{article.readTime} read</span>
            </div>

            <h3 className="text-xl font-black text-zinc-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6 flex-1">{article.desc}</p>

            <button className="w-fit bg-zinc-900 hover:bg-blue-600 text-white rounded-full px-6 py-2.5 text-sm font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 group/btn">
              Read More
              <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </article>
        ))}
      </div>

      {/* Load more */}
      <div className="text-center mt-16">
        <button className="border border-zinc-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white text-zinc-700 font-semibold px-8 py-3 rounded-full text-sm transition-all">
          Load more articles
        </button>
      </div>
    </section>
  );
}