import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

const Testimonials = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const marqueeRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);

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
      a: 'Yes! Simply click "Chat with our team" or "Confirm Enquiry on WhatsApp" and attach photos of your rooms or sofa—our coordinator will confirm exact pricing and same-day slot availability within minutes.',
    },
  ];

  // Continuous Smooth Auto-Scroll (Works reliably across all screen sizes <1024px & >1024px)
  useEffect(() => {
    const container = marqueeRef.current;
    if (!container) return;

    let rafId;
    let lastTime = performance.now();
    const speedPxPerSec = 42; // Smooth Apple-like glide speed

    const step = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!isPausedRef.current && !isDraggingRef.current && container) {
        container.scrollLeft += speedPxPerSec * dt;

        // Seamless infinite loop reset at halfway point
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Mouse & Touch Drag Handlers for Manual Swiping on Mobile/Tablet/Desktop
  const handlePointerDown = (e) => {
    const container = marqueeRef.current;
    if (!container) return;

    isDraggingRef.current = true;
    isPausedRef.current = true;
    startXRef.current = e.pageX ?? e.touches?.[0]?.pageX ?? 0;
    scrollLeftStartRef.current = container.scrollLeft;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !marqueeRef.current) return;
    const x = e.pageX ?? e.touches?.[0]?.pageX ?? 0;
    const walk = (x - startXRef.current) * 1.2;
    marqueeRef.current.scrollLeft = scrollLeftStartRef.current - walk;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setTimeout(() => {
      isPausedRef.current = false;
    }, 1200);
  };

  // Manual Prev/Next Button Scroll
  const scrollReviewsBy = (direction) => {
    const container = marqueeRef.current;
    if (!container) return;

    isPausedRef.current = true;
    const cardStep = window.innerWidth < 640 ? 296 : 360;

    container.scrollBy({
      left: direction * cardStep,
      behavior: "smooth",
    });

    setTimeout(() => {
      isPausedRef.current = false;
    }, 1800);
  };

  return (
    <div
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="overflow-hidden font-mona text-zinc-900 [&_*]:font-mona"
    >
      {/* =========================================================
          SECTION 1: HOMEOWNER REVIEWS MARQUEE (Responsive <1024px + Touch Swipe)
      ========================================================== */}
      <section
        id="reviews"
        className="overflow-hidden border-t border-stone-900/10 bg-[#F3EDE2] py-10 sm:py-14 md:py-16 lg:py-20"
      >
        {/* Main Header */}
        <div className="mx-auto mb-8 w-full max-w-[1656px] px-4 text-center sm:mb-10 sm:px-6 md:px-8 lg:mb-12 lg:px-10 xl:px-12 2xl:px-14">
          <span className="mb-3 inline-block rounded-full bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
            Trusted Across Maharashtra
          </span>

          <h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
            Loved by <span className="text-[#EA580C]">homeowners.</span>
          </h2>
        </div>

        {/* Continuous Auto-Scrolling + Touch-Swipeable Carousel */}
        <div
          ref={marqueeRef}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isDraggingRef.current = false;
            isPausedRef.current = false;
          }}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="flex w-full cursor-grab select-none gap-4 overflow-x-auto px-4 active:cursor-grabbing sm:gap-5 sm:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {[...REVIEWS_DATA, ...REVIEWS_DATA, ...REVIEWS_DATA].map(
            (rev, idx) => (
              <div
                key={`${rev.name}-${idx}`}
                className="flex w-[280px] shrink-0 flex-col justify-between rounded-2xl border border-stone-900/10 bg-white p-6 shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] sm:w-[330px] sm:rounded-3xl md:w-[370px]"
              >
                <div>
                  {/* Stars */}
                  <div className="mb-3.5 flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="mb-5 text-[14px] leading-relaxed text-zinc-700">
                    “{rev.text}”
                  </p>
                </div>

                {/* Reviewer Details */}
                <div className="border-t border-stone-900/5 pt-3 text-[14px] font-semibold text-zinc-900">
                  {rev.name}{" "}
                  <span className="font-normal text-stone-500">
                    • {rev.city}
                  </span>
                </div>
              </div>
            ),
          )}
        </div>

        {/* Apple-Style Compact Controls (Especially helpful below 1024px) */}
        <div className="mx-auto mt-6 flex w-full max-w-[1656px] items-center justify-center gap-3 px-4 sm:mt-7">
          <button
            type="button"
            onClick={() => scrollReviewsBy(-1)}
            aria-label="Previous reviews"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-900/12 bg-white text-zinc-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-[#EA580C]/30 hover:text-[#EA580C] active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="text-xs font-medium text-stone-500">
            Swipe or use arrows to browse reviews
          </span>

          <button
            type="button"
            onClick={() => scrollReviewsBy(1)}
            aria-label="Next reviews"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-900/12 bg-white text-zinc-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-[#EA580C]/30 hover:text-[#EA580C] active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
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
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                  Common Questions
                </span>

                <h2 className="text-[1.8rem] font-bold leading-[1.15] tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-[42px]">
                  Everything you need to know{" "}
                  <span className="text-[#EA580C]">before booking.</span>
                </h2>

                <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-stone-600 sm:text-[15px] lg:mx-0">
                  Have questions before booking your cleaning service? Find
                  everything you need to know about our cleaning process,
                  equipment, safety standards and service quality.
                </p>
              </div>

              {/* Bottom Info Card (Clean White Apple-style Card) */}
              <div className="mt-6 rounded-2xl border border-stone-900/10 bg-white p-5 shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] sm:mt-8 sm:rounded-3xl sm:p-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-500/15 bg-orange-500/10 text-[#EA580C]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-[15px] font-bold text-zinc-900">
                      Still have questions?
                    </h4>

                    <p className="mt-0.5 text-[14px] text-stone-600">
                      We’re happy to help you.
                    </p>
                  </div>
                </div>

                {/* Common 14px Apple-style Micro Action */}
                <button
                  type="button"
                  onClick={() => openWhatsAppMessage()}
                  style={{ fontFamily: "'Mona Sans', sans-serif" }}
                  className="group mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#EA580C] transition-colors hover:text-[#D94E07]"
                >
                  <span>Chat with our team</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* ================= RIGHT FAQ ACCORDION ================= */}
            <div className="min-w-0 lg:col-span-7">
              <div className="space-y-3 sm:space-y-3.5">
                {FAQ_DATA.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;

                  return (
                    <div
                      key={idx}
                      className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#EA580C]/30 bg-white shadow-[0_12px_36px_-16px_rgba(234,88,12,0.12)]"
                          : "border-stone-900/10 bg-white/90 hover:border-stone-900/20 hover:bg-white"
                      }`}
                    >
                      {/* QUESTION */}
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        style={{ fontFamily: "'Mona Sans', sans-serif" }}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                      >
                        <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                          {/* Question Number Badge (Apple Soft Tint) */}
                          <span
                            className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors duration-300 sm:flex ${
                              isOpen
                                ? "bg-[#EA580C] text-white"
                                : "bg-[#FAF7F2] border border-stone-900/10 text-stone-600"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>

                          {/* Question Text */}
                          <span
                            className={`text-[14px] font-semibold leading-snug transition-colors duration-300 sm:text-[15px] ${
                              isOpen ? "text-[#EA580C]" : "text-zinc-900"
                            }`}
                          >
                            {item.q}
                          </span>
                        </div>

                        {/* Toggle Icon */}
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 bg-[#EA580C] text-white"
                              : "bg-[#FAF7F2] border border-stone-900/10 text-zinc-800 group-hover:bg-orange-500/10 group-hover:text-[#EA580C]"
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
                          <div className="px-4 pb-5 sm:px-6 sm:pb-6 sm:pl-[72px]">
                            <div className="border-t border-stone-900/8 pt-3.5">
                              <p className="text-[14px] leading-relaxed text-stone-600">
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
