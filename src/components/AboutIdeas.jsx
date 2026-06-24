export default function AboutIdeas() {
  const values = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Innovation First",
      desc: "We push creative boundaries to deliver cutting-edge solutions."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Speed & Impact",
      desc: "Launch campaigns faster with measurable, data-driven results."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "People Focused",
      desc: "We build around real people — creators, brands, and communities."
    }
  ];

  return (
    <section className="border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-16 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight max-w-md">
            Powerful ideas &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              sales acceleration
            </span>
          </h2>
          <p className="text-zinc-500 text-base md:text-lg leading-relaxed max-w-md md:mt-2">
            We are a software development firm specializing in digital products.
            We build beautiful, functional, and cross-platform solutions that are
            accessible to all.
          </p>
        </div>

        {/* Values cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl border border-zinc-100 bg-gradient-to-br from-white to-zinc-50/50 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white mb-5 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
                {v.icon}
              </div>
              <h3 className="text-xl font-black text-zinc-900 mb-2">{v.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}