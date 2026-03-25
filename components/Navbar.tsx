export default function Navbar() {
  const links = [
    { label: "Schedule", href: "#schedule" },
    { label: "New to Yoga", href: "#new-to-yoga" },
    { label: "Pricing", href: "#pricing" },
    { label: "Teachers", href: "#teachers" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2D6A4F]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="font-serif text-xl font-semibold tracking-wide text-[#FAF9F5]">
          Prism Yoga
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#F0F7F4]/80 hover:text-[#52B788] transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-5 py-2 text-sm font-medium rounded bg-[#52B788] text-white hover:bg-[#3fa374] transition-colors duration-200"
        >
          Book a Class
        </a>
      </div>
    </header>
  );
}
