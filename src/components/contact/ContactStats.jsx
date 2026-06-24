const companies = [
  { name: "Airbnb", color: "#FF5A5F", style: "font-bold" },
  { name: "amazon", color: "#FF9900", style: "font-bold lowercase" },
  { name: "FedEx", color: "#4D148C", style: "font-bold italic" },
  { name: "Microsoft", color: "#737373", style: "font-semibold" },
  { name: "Google", color: "#4285F4", style: "font-medium" },
  { name: "OLA", color: "#9CC227", style: "font-black" },
  { name: "Walmart", color: "#0071CE", style: "font-bold" },
  { name: "OYO", color: "#EE2738", style: "font-black" },
];

export default function ContactStats() {
  return (
    <section className="bg-gradient-to-b from-zinc-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row gap-10 items-start mb-12">
          <div className="md:w-1/3">
            <p className="text-6xl md:text-7xl font-black text-zinc-900 leading-none">
              890<span className="text-blue-600">+</span>
            </p>
            <p className="text-zinc-500 text-sm mt-3 max-w-xs leading-relaxed">
              Big companies trust us to deliver results that matter.
            </p>
          </div>

          {/* Logos grid */}
          <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
            {companies.map((c, i) => (
              <div
                key={i}
                className="group flex items-center justify-center h-16 px-4 rounded-xl bg-white border border-zinc-100 hover:border-zinc-200 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <span
                  className={`text-xl md:text-2xl tracking-tight ${c.style}`}
                  style={{ color: c.color }}
                >
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}