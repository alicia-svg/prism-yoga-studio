const steps = [
  {
    number: "01",
    title: "Choose Your First Class",
    description:
      "Start with our Hatha Foundations or Gentle Yoga classes, designed specifically for beginners. No flexibility required — just an open mind and comfortable clothing.",
  },
  {
    number: "02",
    title: "Arrive Early & Meet Your Teacher",
    description:
      "Come 10 minutes before class begins. Our teachers will warmly welcome you, answer questions, and offer modifications so every pose works for your body.",
  },
  {
    number: "03",
    title: "Build Your Practice",
    description:
      "Consistency is everything. Even two classes a week can shift how you breathe, move, and feel. We'll be here at every stage of your journey.",
  },
];

export default function NewToYoga() {
  return (
    <section id="new-to-yoga" className="py-28 bg-[#F0F7F4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: heading block */}
          <div className="md:sticky md:top-28">
            <p className="text-[#52B788] uppercase tracking-[0.3em] text-xs font-medium mb-4">
              Getting Started
            </p>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2D6A4F] leading-tight mb-6">
              New to{" "}
              <em className="italic font-normal">Yoga?</em>
            </h2>
            <p className="text-[#5a7a68] text-lg leading-relaxed max-w-sm">
              Everyone begins somewhere. Here is everything you need to know to
              walk through our doors with confidence.
            </p>
            <a
              href="#schedule"
              className="inline-flex items-center mt-10 text-[#2D6A4F] font-medium text-sm border-b border-[#2D6A4F]/40 hover:border-[#52B788] hover:text-[#52B788] transition-colors duration-200 pb-0.5"
            >
              Browse beginner classes
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right: steps */}
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`flex gap-8 py-10 ${
                  i < steps.length - 1 ? "border-b border-[#d4e8dc]" : ""
                }`}
              >
                <div className="font-serif text-4xl font-light text-[#2D6A4F]/20 leading-none pt-1 select-none min-w-[3rem]">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#2D6A4F] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#5a7a68] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
