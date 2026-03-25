import Image from "next/image";

const teachers = [
  {
    name: "Sara Lindt",
    specialty: "Hatha & Restorative",
    bio: "Sara studied under Iyengar masters in India and brings a methodical, nurturing presence to her classes. Her restorative sessions are a refuge for body and mind.",
    photo: "/sara-lindt.jpeg",
    position: "center 60%",
  },
  {
    name: "David Park",
    specialty: "Power Vinyasa & Alignment",
    bio: "David's background in physical therapy informs his precision-led approach. His classes are challenging, intelligent, and deeply grounded in anatomical awareness.",
    photo: "/david-park.jpeg",
    position: "center center",
  },
  {
    name: "Maya Chen",
    specialty: "Vinyasa & Breathwork",
    bio: "With over 12 years of practice and a 500-hour RYT certification, Maya weaves breath and movement into transformative sequences that meet students exactly where they are.",
    photo: "/maya-chen.jpeg",
    position: "center center",
  },
];

export default function Teachers() {
  return (
    <section id="teachers" className="py-28 bg-[#F0F7F4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="text-[#52B788] uppercase tracking-[0.3em] text-xs font-medium mb-4">
            Our Guides
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2D6A4F]">
            Meet the Teachers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teachers.map((teacher) => (
            <div key={teacher.name} className="group">
              <div className="relative w-full aspect-video rounded-2xl mb-6 overflow-hidden">
                <Image
                  src={teacher.photo}
                  alt={teacher.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: teacher.position }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-[#2D6A4F] mb-1">
                  {teacher.name}
                </h3>
                <p className="text-[#52B788] text-sm font-medium tracking-wide mb-3">
                  {teacher.specialty}
                </p>
                <p className="text-[#5a7a68] text-sm leading-relaxed">{teacher.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
