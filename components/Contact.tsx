"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-28 bg-[#2D6A4F]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="text-[#52B788] uppercase tracking-[0.3em] text-xs font-medium mb-4">
              Get in Touch
            </p>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-[#FAF9F5] leading-tight mb-6">
              Begin Your{" "}
              <em className="italic font-normal">Journey</em>
            </h2>
            <p className="text-[#F0F7F4]/70 text-lg leading-relaxed mb-12 max-w-sm">
              Have questions about classes, memberships, or your first visit?
              We would love to hear from you.
            </p>

            <div className="space-y-6">
              {[
                { label: "Studio", value: "123 Willow Street, Portland, OR 97201" },
                { label: "Hours", value: "Mon–Fri 6 AM–9 PM · Sat–Sun 7 AM–7 PM" },
                { label: "Email", value: "hello@prismyoga.com" },
                { label: "Phone", value: "(503) 555-0182" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <span className="text-[#52B788] text-xs uppercase tracking-widest font-medium min-w-[56px] pt-0.5">
                    {item.label}
                  </span>
                  <span className="text-[#F0F7F4]/75 text-sm leading-relaxed">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-[#FAF9F5] rounded-2xl p-8 md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-[#F0F7F4] flex items-center justify-center mb-5">
                  <svg className="w-7 h-7 text-[#52B788]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#2D6A4F] mb-2">
                  Message Received
                </h3>
                <p className="text-[#5a7a68] text-sm">
                  We will be in touch within 24 hours. Welcome to the Prism
                  community.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#5a7a68] uppercase tracking-wider mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane"
                      className="w-full px-4 py-3 rounded-lg border border-[#d4e8dc] bg-white text-[#1a2e1f] text-sm placeholder:text-[#a8c4b4] focus:outline-none focus:border-[#52B788] focus:ring-2 focus:ring-[#52B788]/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5a7a68] uppercase tracking-wider mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Smith"
                      className="w-full px-4 py-3 rounded-lg border border-[#d4e8dc] bg-white text-[#1a2e1f] text-sm placeholder:text-[#a8c4b4] focus:outline-none focus:border-[#52B788] focus:ring-2 focus:ring-[#52B788]/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5a7a68] uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-[#d4e8dc] bg-white text-[#1a2e1f] text-sm placeholder:text-[#a8c4b4] focus:outline-none focus:border-[#52B788] focus:ring-2 focus:ring-[#52B788]/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5a7a68] uppercase tracking-wider mb-2">
                    I am interested in
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-lg border border-[#d4e8dc] bg-white text-[#1a2e1f] text-sm focus:outline-none focus:border-[#52B788] focus:ring-2 focus:ring-[#52B788]/20 transition appearance-none"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Drop-in class</option>
                    <option>Monthly membership</option>
                    <option>Unlimited membership</option>
                    <option>Private sessions</option>
                    <option>Just browsing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5a7a68] uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us a little about yourself or ask anything..."
                    className="w-full px-4 py-3 rounded-lg border border-[#d4e8dc] bg-white text-[#1a2e1f] text-sm placeholder:text-[#a8c4b4] focus:outline-none focus:border-[#52B788] focus:ring-2 focus:ring-[#52B788]/20 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#2D6A4F] text-[#FAF9F5] text-sm font-medium tracking-wide rounded-lg hover:bg-[#235640] transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
