"use client";
import { useState } from "react";

export default function HomeTestimonial() {
  const testimonials = [
    {
      stars: 5,
      quote: "We grew our online revenue by 32% in 3 months — thanks to this platform.",
      name: "Renee Wells",
      role: "Marketing Lead, DTC Beauty Brand",
      avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&w=100&h=100&fit=crop"
    },
    {
      stars: 5,
      quote: "Visi.Bridge made finding the right influencers effortless. The ROI tracking is a game-changer.",
      name: "Marcus Chen",
      role: "Brand Manager, Tech Startup",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&w=100&h=100&fit=crop"
    },
    {
      stars: 4,
      quote: "The platform's analytics gave us insights we never had before. Highly recommended for any brand.",
      name: "Sarah Okonkwo",
      role: "Founder, Fashion Boutique",
      avatar: "https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&w=100&h=100&fit=crop"
    }
  ];

  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-14">
        <div className="md:w-1/2">
          <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
            What our customers are saying
          </h2>
        </div>
        <div className="md:w-1/2 md:pt-12">
          <p className="text-zinc-500 text-base leading-relaxed">
            Trusted by hundreds of brands and creators across industries to meet their goals.
          </p>
        </div>
      </div>

      {/* Quote card */}
      <div className="relative bg-gradient-to-br from-zinc-50 to-white border border-zinc-100 rounded-3xl p-8 md:p-14 shadow-xl">
        {/* Big quote mark */}
        <div className="absolute top-6 left-8 md:top-10 md:left-12 text-blue-100 text-9xl md:text-[180px] font-black leading-none select-none">"</div>

        <div className="relative z-10">
          {/* Stars */}
          <div className="flex items-center gap-1 mb-6">
            {[1,2,3,4,5].map(i => (
              <svg key={i} className={`w-5 h-5 ${i <= t.stars ? "text-yellow-400" : "text-zinc-200"}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-zinc-500 text-sm font-semibold ml-2">{t.stars}.0</span>
          </div>

          {/* Quote */}
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 leading-snug max-w-3xl mb-8 transition-opacity duration-300">
            "{t.quote}"
          </blockquote>

          {/* Author + nav */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden shadow-lg ring-2 ring-white">
                <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-black text-zinc-900">{t.name}</p>
                <p className="text-zinc-500 text-sm">{t.role}</p>
              </div>
            </div>

            {/* Pagination dots */}
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-zinc-900" : "w-2 bg-zinc-300 hover:bg-zinc-400"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2 ml-2">
                <button 
                  onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
                  className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button 
                  onClick={() => setActive((active + 1) % testimonials.length)}
                  className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-blue-600 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}