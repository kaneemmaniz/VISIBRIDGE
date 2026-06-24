export default function CTAAndFooter() {
  return (
    <div className="bg-zinc-950 text-white">
      {/* CTA Section */}
      <div className="relative max-w-7xl mx-auto px-10 py-24 flex justify-between items-center overflow-hidden">
        {/* Warm glow left */}
        <div className="absolute left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-orange-900 rounded-full blur-3xl opacity-40" />
        {/* Cool glow right */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-teal-900 rounded-full blur-3xl opacity-40" />

        <div className="relative z-10 max-w-lg">
         <h2 className="text-5xl font-black leading-[1.1] mb-6 max-w-md">
  Think beyond the wave
</h2>
          <div className="flex items-start gap-4">
            <div className="w-8 h-0.5 bg-white mt-3 flex-shrink-0" />
            <p className="text-gray-300 text-sm leading-relaxed">
              Join the platform where impactful partnerships begin.
            </p>
          </div>
        </div>

        <button className="relative z-10 bg-white text-black rounded-full px-8 py-4 font-semibold hover:bg-gray-100 transition text-sm">
          Try for free
        </button>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-10 py-16 grid grid-cols-2 md:grid-cols-5 gap-10 border-t border-zinc-800">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-xl font-black mb-4">Visi.Bridge</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            We built an elegant solution. Our team connect Influencers and brands to drive authentic engagement, and expand brand visibility.
          </p>
        </div>

        {[
          {
            heading: "Company",
            links: ["About Us", "Pricing", "Jobs", "Blog"]
          },
          {
            heading: "Legal",
            links: ["Terms & Conditions", "Privacy Policy", "Cookie Policy", "Data Protection"]
          },
          {
            heading: "Discover",
            links: ["CRM Comparison", "Partner Program", "What is CRM", "Resource"]
          },
          {
            heading: "Help Center",
            links: ["Community", "Knowledge Base", "Academy", "Support"]
          }
        ].map((col) => (
          <div key={col.heading}>
            <h4 className="font-bold mb-4 text-sm">{col.heading}</h4>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 text-sm hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-10 py-6 border-t border-zinc-800 text-center text-gray-500 text-xs">
        © 2024 Visi.Bridge. All rights reserved.
      </div>
    </div>
  );
}