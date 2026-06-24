export default function Features() {
  const features = [
    {
      title: "Automation",
      description: "Automate repetitive tasks and streamline workflows."
    },
    {
      title: "Analytics",
      description: "Track performance with real-time analytics."
    },
    {
      title: "Integrations",
      description: "Connect with your favorite tools and platforms."
    },
    {
      title: "Collaboration",
      description: "Work together with your team in real time."
    },
    {
      title: "Security",
      description: "Enterprise-grade security to protect your data."
    },
    {
      title: "Scalability",
      description: "Grow your business without worrying about limits."
    }
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 mt-32">

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
        <p className="text-gray-400">
          Everything you need to run and grow your business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition"
          >
            <h3 className="text-xl font-semibold mb-3">
              {feature.title}
            </h3>

            <p className="text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}