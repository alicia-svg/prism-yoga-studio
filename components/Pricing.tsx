const plans = [
  {
    name: "Drop-In",
    price: "$22",
    per: "per class",
    description: "Perfect for visitors or those exploring our studio for the first time.",
    features: [
      "Single class access",
      "Any class style",
      "Mat & props included",
      "No commitment required",
    ],
    cta: "Book a Class",
    featured: false,
  },
  {
    name: "Monthly",
    price: "$115",
    per: "per month",
    description: "Commit to your practice with unlimited access and meaningful savings.",
    features: [
      "Unlimited classes",
      "Priority booking",
      "Mat & props included",
      "1 guest pass / month",
      "Member-only workshops",
    ],
    cta: "Start Monthly",
    featured: true,
  },
  {
    name: "Unlimited",
    price: "$89",
    per: "per month, annual",
    description: "Our best value for dedicated practitioners ready to go all in.",
    features: [
      "Unlimited classes",
      "First-priority booking",
      "Mat & props included",
      "2 guest passes / month",
      "All workshops included",
      "Private session discount",
    ],
    cta: "Go Unlimited",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="text-[#52B788] uppercase tracking-[0.3em] text-xs font-medium mb-4">
            Memberships
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2D6A4F] mb-6">
            Simple Pricing
          </h2>
          <p className="text-[#5a7a68] text-lg max-w-md mx-auto">
            Transparent, honest pricing with no hidden fees. Find the plan that
            fits your life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.featured
                  ? "bg-[#2D6A4F] text-[#FAF9F5] shadow-2xl shadow-[#2D6A4F]/20 scale-[1.02]"
                  : "bg-white border border-[#d4e8dc]"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-[#52B788] text-white text-xs font-medium px-4 py-1.5 rounded-full tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3
                  className={`font-serif text-2xl font-medium mb-1 ${
                    plan.featured ? "text-[#FAF9F5]" : "text-[#2D6A4F]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    plan.featured ? "text-[#F0F7F4]/70" : "text-[#5a7a68]"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span
                    className={`font-serif text-5xl font-light ${
                      plan.featured ? "text-[#FAF9F5]" : "text-[#2D6A4F]"
                    }`}
                  >
                    {plan.price}
                  </span>
                </div>
                <p
                  className={`text-sm mt-1 ${
                    plan.featured ? "text-[#F0F7F4]/60" : "text-[#5a7a68]"
                  }`}
                >
                  {plan.per}
                </p>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${
                        plan.featured ? "text-[#52B788]" : "text-[#52B788]"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.featured ? "text-[#F0F7F4]/85" : "text-[#3d5a48]"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex items-center justify-center w-full py-3.5 rounded-lg text-sm font-medium tracking-wide transition-colors duration-200 ${
                  plan.featured
                    ? "bg-[#52B788] text-white hover:bg-[#3fa374]"
                    : "bg-[#F0F7F4] text-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white border border-[#d4e8dc] hover:border-[#2D6A4F]"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
