const schedule = [
  {
    day: "Monday",
    classes: [
      { time: "6:30 AM", name: "Morning Flow", instructor: "Maya Chen", level: "All Levels", duration: "60 min" },
      { time: "12:00 PM", name: "Lunch Reset", instructor: "David Park", level: "Beginner", duration: "45 min" },
      { time: "6:00 PM", name: "Vinyasa Flow", instructor: "Sara Lindt", level: "Intermediate", duration: "75 min" },
    ],
  },
  {
    day: "Tuesday",
    classes: [
      { time: "7:00 AM", name: "Hatha Foundations", instructor: "Sara Lindt", level: "Beginner", duration: "60 min" },
      { time: "5:30 PM", name: "Yin Yoga", instructor: "Maya Chen", level: "All Levels", duration: "75 min" },
      { time: "7:15 PM", name: "Power Vinyasa", instructor: "David Park", level: "Advanced", duration: "60 min" },
    ],
  },
  {
    day: "Wednesday",
    classes: [
      { time: "6:30 AM", name: "Morning Flow", instructor: "Maya Chen", level: "All Levels", duration: "60 min" },
      { time: "10:00 AM", name: "Gentle Yoga", instructor: "Sara Lindt", level: "Beginner", duration: "60 min" },
      { time: "6:00 PM", name: "Vinyasa Flow", instructor: "David Park", level: "Intermediate", duration: "75 min" },
    ],
  },
  {
    day: "Thursday",
    classes: [
      { time: "7:00 AM", name: "Breathwork & Meditation", instructor: "Maya Chen", level: "All Levels", duration: "45 min" },
      { time: "5:30 PM", name: "Hatha Foundations", instructor: "Sara Lindt", level: "Beginner", duration: "60 min" },
      { time: "7:15 PM", name: "Restorative", instructor: "Maya Chen", level: "All Levels", duration: "75 min" },
    ],
  },
  {
    day: "Friday",
    classes: [
      { time: "6:30 AM", name: "Morning Flow", instructor: "David Park", level: "All Levels", duration: "60 min" },
      { time: "12:00 PM", name: "Lunch Reset", instructor: "Sara Lindt", level: "Beginner", duration: "45 min" },
      { time: "5:30 PM", name: "Vinyasa Flow", instructor: "Maya Chen", level: "Intermediate", duration: "75 min" },
    ],
  },
  {
    day: "Saturday",
    classes: [
      { time: "8:00 AM", name: "Weekend Warrior Flow", instructor: "David Park", level: "All Levels", duration: "90 min" },
      { time: "10:30 AM", name: "Gentle Yoga", instructor: "Sara Lindt", level: "Beginner", duration: "60 min" },
      { time: "12:30 PM", name: "Yin & Meditation", instructor: "Maya Chen", level: "All Levels", duration: "75 min" },
    ],
  },
  {
    day: "Sunday",
    classes: [
      { time: "9:00 AM", name: "Community Flow", instructor: "All Teachers", level: "All Levels", duration: "75 min" },
      { time: "11:00 AM", name: "Restorative Sunday", instructor: "Maya Chen", level: "All Levels", duration: "90 min" },
    ],
  },
];

const levelColors: Record<string, string> = {
  "All Levels": "bg-[#F0F7F4] text-[#2D6A4F]",
  Beginner: "bg-emerald-50 text-emerald-700",
  Intermediate: "bg-amber-50 text-amber-700",
  Advanced: "bg-rose-50 text-rose-700",
};

export default function Schedule() {
  return (
    <section id="schedule" className="py-28 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="text-[#52B788] uppercase tracking-[0.3em] text-xs font-medium mb-4">
            Weekly Classes
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2D6A4F]">
            Class Schedule
          </h2>
        </div>

        <div className="space-y-10">
          {schedule.map((day) => (
            <div key={day.day}>
              <h3 className="font-serif text-2xl font-medium text-[#2D6A4F] mb-4 pb-2 border-b border-[#d4e8dc]">
                {day.day}
              </h3>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[#5a7a68] text-xs uppercase tracking-wider">
                      <th className="pb-3 pr-6 font-medium w-24">Time</th>
                      <th className="pb-3 pr-6 font-medium">Class</th>
                      <th className="pb-3 pr-6 font-medium">Instructor</th>
                      <th className="pb-3 pr-6 font-medium">Level</th>
                      <th className="pb-3 font-medium">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0F7F4]">
                    {day.classes.map((cls, i) => (
                      <tr key={i} className="group hover:bg-[#F0F7F4]/60 transition-colors">
                        <td className="py-4 pr-6 font-medium text-[#2D6A4F] tabular-nums">
                          {cls.time}
                        </td>
                        <td className="py-4 pr-6 font-medium text-[#1a2e1f]">
                          {cls.name}
                        </td>
                        <td className="py-4 pr-6 text-[#5a7a68]">{cls.instructor}</td>
                        <td className="py-4 pr-6">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              levelColors[cls.level] ?? "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {cls.level}
                          </span>
                        </td>
                        <td className="py-4 text-[#5a7a68]">{cls.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile cards */}
              <div className="md:hidden space-y-3">
                {day.classes.map((cls, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-lg p-4 border border-[#d4e8dc]"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium text-[#1a2e1f]">{cls.name}</span>
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                          levelColors[cls.level] ?? "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {cls.level}
                      </span>
                    </div>
                    <div className="text-sm text-[#5a7a68]">
                      {cls.time} · {cls.instructor} · {cls.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
