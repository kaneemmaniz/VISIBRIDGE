"use client";
import { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
];

export default function AboutStory() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);
  const getIdx = (offset) => (current + offset + images.length) % images.length;

  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-0 px-4 lg:px-0">
        
        {/* Left side image (preview) */}
        <div className="hidden lg:block w-[140px] flex-shrink-0 rounded-2xl overflow-hidden opacity-40 hover:opacity-60 transition-opacity">
          <img src={images[getIdx(-1)]} alt="Previous" className="w-full h-[260px] object-cover" />
        </div>

        {/* Main carousel image */}
        <div className="relative flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl mx-4">
          <img
            src={images[current]}
            alt="Our story"
            className="w-full lg:w-[520px] h-[280px] md:h-[340px] object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          
          {/* Navigation arrows */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all hover:scale-110"
            >
              <svg className="w-4 h-4 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Dots */}
            <div className="flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all hover:scale-110"
            >
              <svg className="w-4 h-4 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Story text */}
        <div className="px-6 lg:px-10 max-w-sm">
          <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            Our Story
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 leading-tight mb-4">
            Our Story
          </h2>
          <p className="text-zinc-500 text-sm md:text-base leading-relaxed mb-6">
            Over the years at Visi.Bridge, we've put a lot of thought into
            what makes us who we are. The qualities that unite us, that make
            us such an effective team, and that push us to keep growing.
          </p>
          <button className="bg-zinc-900 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
            See Details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Right side image (preview) */}
        <div className="hidden lg:block w-[200px] flex-shrink-0 rounded-2xl overflow-hidden opacity-40 hover:opacity-60 transition-opacity">
          <img src={images[getIdx(1)]} alt="Next" className="w-full h-[260px] object-cover" />
        </div>
      </div>
    </section>
  );
}