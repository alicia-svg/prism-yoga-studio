import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/hero-image.jpeg"
        alt="Prism Yoga Studio"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Subtle dark vignette for text legibility */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-white uppercase tracking-[0.3em] text-base md:text-lg font-semibold mb-6 drop-shadow-sm mt-32">
          A Sanctuary for Movement &amp; Breath
        </p>
        <h1 className="font-serif text-6xl md:text-8xl font-light text-[#FAF9F5] leading-tight mb-8">
          Find Your <em className="italic font-normal text-[#7ecba4]">Prism</em>
        </h1>
        <p className="text-[#F0F7F4]/80 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12">
          Step into stillness. Discover the practice that transforms not just
          your body, but your entire way of being in the world.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#schedule"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#2a8a5a] text-white text-sm font-medium tracking-wide rounded hover:bg-[#226e48] transition-colors duration-200"
          >
            View Schedule
          </a>
          <a
            href="#new-to-yoga"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#2a8a5a] text-white text-sm font-medium tracking-wide rounded hover:bg-[#226e48] transition-colors duration-200"
          >
            New to Yoga?
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#F0F7F4]/40 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#F0F7F4]/30 to-transparent" />
      </div>
    </section>
  );
}
