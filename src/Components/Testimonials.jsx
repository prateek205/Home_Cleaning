import { ArrowRight, Plus, ShieldCheck, Star } from "lucide-react";
import React, { useState } from "react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

const Testimonials = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Homeowner Reviews Across Maharashtra
  const REVIEWS_DATA = [
    {
      name: "Prashant Deshmukh",
      city: "Chhatrapati Sambhajinagar",
      text: "Our balcony had heavy monsoon moss and kitchen wall tiles were covered in oil grease. Shree Swami Samarth team made everything shine like brand new!",
    },
    {
      name: "Snehal Kulkarni",
      city: "Pune",
      text: "Booked 2 BHK deep cleaning before Griha Pravesh. Every window track, washroom tile, and wardrobe was spotless. Truly Clean Home... Happy Home!",
    },
    {
      name: "Amol Wankhede",
      city: "Amravati",
      text: "Their bathroom acid-free descaling removed 4-year-old hard-water stains without damaging our chrome taps. Very polite and punctual staff.",
    },
    {
      name: "Madhuri Joshi",
      city: "Nagpur",
      text: "Sofa shampooing and living hall floor polishing gave our drawing room a 5-star hotel look. Highly recommend their service!",
    },
  ];

  // Common Booking FAQs
  const FAQ_DATA = [
    {
      q: "Are your cleaning solutions safe for kids, elders, and Italian marble?",
      a: "Yes, 100%. We strictly use hospital-grade, pH-neutral, and acid-free biodegradable solutions that eliminate 99.9% germs without leaving harsh fumes or etching marble, granite, or chrome taps.",
    },
    {
      q: "Do you bring your own rotary scrubbing machines, vacuum & ladders?",
      a: "Completely. Our uniformed team arrives with single-disc rotary floor scrubbers, wet & dry HEPA vacuum cleaners, microfiber spin-mops, telescopic poles, and all eco-safe consumables.",
    },
    {
      q: "How long does a full 1 BHK, 2 BHK, or 3 BHK deep clean take?",
      a: "Typically 3–4 hours for a 1 BHK (2 specialists), 4–5 hours for a 2 BHK (3 specialists), and 6–7 hours for a 3 BHK/Villa (4–5 specialists) supervised by an on-site quality lead.",
    },
    {
      q: "Can I share my room photos on WhatsApp for a custom quotation?",
      a: 'Yes! Simply click "Confirm Quote on WhatsApp" below and attach photos of your rooms or sofa—our coordinator will confirm exact pricing and same-day slot availability within minutes.',
    },
  ];

  return (
    <div className="overflow-hidden font-mona [&_*]:font-mona">
      {/* =========================================================
          SECTION 1: HOMEOWNER REVIEWS MARQUEE
      ========================================================== */}

      <section
        id="reviews"
        className="overflow-hidden border-t border-stone-900/10 bg-[#F3EDE2] py-10 sm:py-14 md:py-16 lg:py-20"
      >
        {/* Main Container */}
        <div className="mx-auto mb-8 w-full max-w-[1440px] px-4 text-center sm:mb-10 sm:px-6 md:px-8 lg:mb-12 lg:px-10 xl:px-12 2xl:px-16">
          <span className="text-[11px] font-bold text-orange-700 sm:text-xs">
            Trusted Across Maharashtra
          </span>

          <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-zinc-900 sm:text-3xl md:text-4xl">
            Loved by homeowners.
          </h2>
        </div>

        {/* Reviews Marquee */}
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee-slow flex w-max gap-4 px-4 sm:gap-5 sm:px-6">
            {[...REVIEWS_DATA, ...REVIEWS_DATA].map((rev, idx) => (
              <div
                key={`${rev.name}-${idx}`}
                className="flex w-[270px] shrink-0 flex-col rounded-2xl border border-stone-900/10 bg-white p-5 shadow-sm sm:w-[320px] sm:rounded-3xl sm:p-6 md:w-[360px] lg:w-[380px]"
              >
                {/* Stars */}
                <div className="mb-3 flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mb-5 flex-1 text-xs leading-relaxed text-zinc-800 sm:text-sm">
                  “{rev.text}”
                </p>

                {/* Reviewer Details */}
                <div className="text-xs font-bold text-zinc-900 sm:text-sm">
                  {rev.name}{" "}
                  <span className="font-medium text-stone-500">
                    • {rev.city}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: SMOOTH ACCORDION FAQ
      ========================================================== */}

      <section
        id="faqs"
        className="relative border-t border-stone-900/10 bg-[#FAF7F2] py-10 sm:py-14 md:py-16 lg:py-20 xl:py-24 2xl:py-28"
      >
        {/* Main Container */}

        <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* ================= LEFT CONTENT ================= */}

            <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5">
              <div className="flex flex-col items-center text-center min-[1025px]:items-start min-[1025px]:text-left">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-700/10 px-3 py-1.5 text-[11px] font-semibold text-orange-800 sm:mb-5 sm:px-3.5 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-700" />
                  Common Questions
                </span>

                <h2 className="text-2xl font-bold leading-[1.15] tracking-[-0.04em] text-zinc-900 sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[46px]">
                  Everything you need to know{" "}
                  <span className="text-orange-700">before booking.</span>
                </h2>

                <p className="mx-auto mt-4 max-w-md text-xs leading-6 text-stone-600 sm:mt-5 sm:text-sm sm:leading-7 md:text-base min-[1025px]:mx-0">
                  Have questions before booking your cleaning service? Find
                  everything you need to know about our cleaning process,
                  equipment, safety standards and service quality.
                </p>
              </div>

              {/* Bottom Info Card */}

              <div className="mt-6 rounded-2xl border border-stone-900/10 bg-[#F3EDE2] p-4 sm:mt-8 sm:rounded-3xl sm:p-5 md:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-orange-700 sm:h-11 sm:w-11">
                    <ShieldCheck className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-zinc-900 sm:text-base">
                      Still have questions?
                    </h4>

                    <p className="mt-0.5 text-xs text-stone-600 sm:text-sm">
                      We're happy to help you.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openWhatsAppMessage()}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-orange-700 transition-colors hover:text-orange-800 sm:text-sm"
                >
                  Chat with our team
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* ================= RIGHT FAQ ACCORDION ================= */}

            <div className="min-w-0 lg:col-span-7">
              <div className="space-y-3 sm:space-y-4">
                {FAQ_DATA.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;

                  return (
                    <div
                      key={idx}
                      className={`group overflow-hidden rounded-xl border transition-all duration-300 sm:rounded-2xl ${
                        isOpen
                          ? "border-orange-700/30 bg-white shadow-[0_12px_35px_rgba(0,0,0,0.05)]"
                          : "border-stone-900/10 bg-white/80 hover:border-orange-700/25 hover:bg-white"
                      }`}
                    >
                      {/* QUESTION */}

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-5 md:gap-5 md:px-7 md:py-6"
                      >
                        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                          {/* Question Number */}

                          <span
                            className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors duration-300 sm:flex ${
                              isOpen
                                ? "bg-orange-700 text-white"
                                : "bg-[#F3EDE2] text-stone-600"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>

                          {/* Question Text */}

                          <span
                            className={`text-xs font-bold leading-relaxed transition-colors duration-300 sm:text-sm md:text-base ${
                              isOpen ? "text-orange-800" : "text-zinc-900"
                            }`}
                          >
                            {item.q}
                          </span>
                        </div>

                        {/* Toggle Icon */}

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 sm:h-9 sm:w-9 ${
                            isOpen
                              ? "rotate-45 bg-orange-700 text-white"
                              : "bg-[#F3EDE2] text-zinc-900 group-hover:bg-orange-700/10"
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>

                      {/* ANSWER */}

                      <div
                        id={`faq-answer-${idx}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-4 pb-5 sm:px-5 sm:pb-6 md:pb-6 md:pl-[76px] md:pr-7">
                            <div className="border-t border-stone-900/10 pt-3 sm:pt-4">
                              <p className="text-xs leading-6 text-stone-600 sm:text-sm sm:leading-7">
                                {item.a}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
