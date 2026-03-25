export default function Footer() {
  return (
    <footer className="bg-[#1a2e1f] py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl text-[#FAF9F5] mb-1">Prism Yoga Studio</p>
          <p className="text-[#5a7a68] text-sm">123 Willow Street, Portland, OR 97201</p>
        </div>
        <nav className="flex gap-6 flex-wrap justify-center">
          {["#schedule", "#new-to-yoga", "#pricing", "#teachers", "#contact"].map((href) => (
            <a
              key={href}
              href={href}
              className="text-[#5a7a68] hover:text-[#52B788] text-sm capitalize transition-colors duration-200"
            >
              {href.replace("#", "").replace(/-/g, " ")}
            </a>
          ))}
        </nav>
        <p className="text-[#3d5a48] text-xs">
          &copy; {new Date().getFullYear()} Prism Yoga Studio
        </p>
      </div>
    </footer>
  );
}
