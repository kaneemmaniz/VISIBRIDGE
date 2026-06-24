import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100 via-indigo-50 to-transparent rounded-full blur-3xl opacity-60 translate-x-1/4 -translate-y-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-20 relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <svg className="w-4 h-4 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-zinc-900 font-medium">About</span>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          {/* Left — Heading */}
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-6">
              About Visi.Bridge
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 leading-[1.05] tracking-tight">
              Everything you need to get the attention of your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">audience</span>
            </h1>
          </div>

          {/* Right — Description + CTA */}
          <div className="lg:w-1/2 lg:pt-12">
            <div className="flex items-start gap-5">
              <div className="w-12 h-px bg-zinc-300 mt-3 flex-shrink-0 hidden md:block" />
              <div>
                <p className="text-zinc-500 text-base md:text-lg leading-relaxed mb-8">
                  Our digital agency helps clients develop, implement, and maintain
                  successful digital marketing strategies across all channels. We
                  work with you to build your brand and create online businesses
                  that grow.
                </p>

                {/* Spinning badge / CTA */}
                <Link href="/contact">
                  <div className="group relative w-28 h-28 cursor-pointer">
                    <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_12s_linear_infinite]">
                      <defs>
                        <path id="badge-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                      </defs>
                      <text fill="#27272a" fontSize="10" letterSpacing="3" fontWeight="600">
                        <textPath href="#badge-circle">· GET IN TOUCH · GET IN TOUCH </textPath>
                      </text>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-zinc-900 group-hover:bg-blue-600 flex items-center justify-center transition-all group-hover:scale-110">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}