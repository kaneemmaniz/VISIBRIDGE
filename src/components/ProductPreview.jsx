export default function ProductPreview() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-24">

      <div className="bg-zinc-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">

        {/* Fake browser header */}
        <div className="flex gap-2 p-4 border-b border-gray-800">

          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>

        </div>

        {/* Preview area */}
        <div className="h-[420px] flex items-center justify-center text-gray-400">

          Product Interface Preview

        </div>

      </div>

    </section>
  );
}