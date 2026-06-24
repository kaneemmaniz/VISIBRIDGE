import Link from "next/link";

export default function AboutJoinTeam() {
  return (
    <section className="border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-16">
          {/* Left */}
          <div className="md:w-1/2">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              We're hiring
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-[1.08]">
              Join our team, the one with the{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                master touch
              </span>
            </h2>
          </div>

          {/* Right */}
          <div className="md:w-1/2 md:pt-6">
            <p className="text-zinc-500 text-base leading-relaxed mb-8">
              We believe it takes great people to make a great product.
              That's why we hire not only the perfect professional fits,
              but people who embody our company values and push boundaries.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <button className="bg-zinc-900 hover:bg-blue-600 text-white font-semibold px-6 py-3.5 rounded-full text-sm transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
                  See Open Positions
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </Link>
              <Link href="/about">
                <button className="border border-zinc-200 hover:border-zinc-400 text-zinc-700 font-semibold px-6 py-3.5 rounded-full text-sm transition-all hover:shadow-md">
                  Learn more
                </button>
              </Link>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 mt-10 pt-6 border-t border-zinc-100">
              <div>
                <p className="text-2xl font-black text-zinc-900">20+</p>
                <p className="text-zinc-500 text-xs">Team members</p>
              </div>
              <div>
                <p className="text-2xl font-black text-zinc-900">5</p>
                <p className="text-zinc-500 text-xs">Countries</p>
              </div>
              <div>
                <p className="text-2xl font-black text-zinc-900">100%</p>
                <p className="text-zinc-500 text-xs">Remote friendly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}