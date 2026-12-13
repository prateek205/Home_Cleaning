import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import CtaButton from "../Utils/CTAButtons";
import "../index.css";

const DEFAULT_HERO_ZONES = [
  {
    id: "living",
    shortName: "Living Hall",
    label: "Living Hall & Sofa",
    imageUrl: "/homeCleaningImages/hall-2.png",
  },
  {
    id: "kitchen",
    shortName: "Kitchen",
    label: "Modular Kitchen",
    imageUrl: "/homeCleaningImages/kitchen-2.jpeg",
  },
  {
    id: "bathroom",
    shortName: "Bathroom",
    label: "Bathroom Descaling",
    imageUrl: "/homeCleaningImages/washroom-2.jpeg",
  },
  {
    id: "bedroom",
    shortName: "Bedroom",
    label: "Bedroom & Mattress",
    imageUrl: "/homeCleaningImages/bedroom-2.jpeg",
  },
  {
    id: "balcony",
    shortName: "Balcony",
    label: "Balcony & Terrace",
    imageUrl: "/homeCleaningImages/balcony-2.jpeg",
  },
];

const Home = ({
  logoSrc = "/homeCleaningImages/logo.jpeg",
  zones = DEFAULT_HERO_ZONES,
  onNavigate = () => {},
  onOpenPhotoModal = () => {},
}) => {
  // Active zone & horizontal carousel state
  const [swiperIndex, setSwiperIndex] = useState(0);
  const [swiperPaused, setSwiperPaused] = useState(false);
  const swipeStartXRef = useRef(null);

  const goToSlide = useCallback(
    (nextIdx) => {
      const total = zones.length;
      if (!total) return;

      const wrapped = ((nextIdx % total) + total) % total;
      setSwiperIndex(wrapped);
    },
    [zones.length],
  );

  // Automatic slider
  useEffect(() => {
    if (swiperPaused || !zones.length) return;

    const interval = setInterval(() => {
      goToSlide(swiperIndex + 1);
    }, 3800);

    return () => clearInterval(interval);
  }, [swiperIndex, swiperPaused, goToSlide, zones.length]);

  // Touch & Mouse swipe handlers
  const handlePointerDown = (e) => {
    swipeStartXRef.current = e.clientX ?? e.touches?.[0]?.clientX ?? null;
  };

  const handlePointerUp = (e) => {
    if (swipeStartXRef.current === null) return;

    const endX =
      e.clientX ?? e.changedTouches?.[0]?.clientX ?? swipeStartXRef.current;

    const deltaX = endX - swipeStartXRef.current;
    swipeStartXRef.current = null;

    if (Math.abs(deltaX) > 42) {
      goToSlide(deltaX < 0 ? swiperIndex + 1 : swiperIndex - 1);
    }
  };

  // Typewriter animation
  const typingPhrases = [
    "Happy Home.",
    "Spotless Shine.",
    "Deep Sanitized.",
    "Fresh & Pure.",
  ];

  const longestPhrase = "Deep Sanitized.";

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = typingPhrases[phraseIndex];
    const len = currentPhrase.length;
    const progress = len > 0 ? typedText.length / len : 0;
    const middleSpeedFactor = Math.sin(progress * Math.PI);

    let delay;

    if (!isDeleting && typedText === currentPhrase) {
      delay = 2800;
    } else if (isDeleting && typedText === "") {
      delay = 550;
    } else if (!isDeleting) {
      delay = Math.round(210 - middleSpeedFactor * 152);
    } else {
      delay = Math.round(125 - middleSpeedFactor * 87);
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
      } else if (isDeleting) {
        setTypedText(currentPhrase.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  // Section navigation
  const handleActionNav = (sectionId) => {
    const targetEl = document.getElementById(sectionId);

    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      console.warn(
        `Section with id "${sectionId}" was not found. Check the target section ID.`,
      );
    }
  };

  return (
    <section
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="relative py-10 sm:py-12 lg:py-16 xl:py-20 bg-[#FAF7F2] text-zinc-900 overflow-hidden font-mona"
    >
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[440px] h-[440px] rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-1/5 w-[380px] h-[380px] rounded-full bg-amber-500/10 blur-3xl" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
        <div className="grid grid-cols-1 items-center justify-items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN */}
          <div
            style={{ fontFamily: "'Mona Sans', sans-serif" }}
            className="mx-auto flex w-full max-w-[620px] flex-col items-center text-center lg:items-start lg:text-left"
          >
            {/* Apple-Style Subtle Eyebrow Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#EA580C]/20 bg-orange-500/8 px-3.5 py-1.5 text-xs font-semibold text-[#EA580C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
              <span>॥ श्री स्वामी समर्थ ॥ • Deep Home Cleaning</span>
            </div>

            {/* Hero Headline */}
            <h1 className="w-full text-center text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] text-zinc-950 sm:text-6xl lg:text-left xl:text-[4.5rem]">
              <span className="block whitespace-nowrap">Clean Home.</span>

              <span className="mt-1.5 inline-grid align-bottom">
                <span
                  aria-hidden="true"
                  className="invisible pointer-events-none col-start-1 row-start-1 select-none whitespace-nowrap"
                >
                  {longestPhrase}
                  <span className="typing-caret" />
                </span>

                <span className="col-start-1 row-start-1 whitespace-nowrap">
                  {typedText.split("").map((ch, i) => (
                    <span
                      key={`${phraseIndex}-${i}`}
                      className="typed-char text-liquid-saffron"
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))}

                  <span className="typing-caret" aria-hidden="true" />
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-6 max-w-[540px] text-center text-[16px] font-normal leading-[1.6] text-stone-600 sm:text-[18px] lg:mx-0 lg:text-left lg:text-[19px]">
              Precision deep cleaning for balconies, kitchens, washrooms,
              bedrooms, and living halls. Eco-safe solutions & machine buffing
              delivered with devotional care.
            </p>

            {/* Common CTA Buttons (Unified 14px Mona Sans, Apple Light Theme) */}
            <div className="home-cta-buttons mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row lg:justify-start">
              <div className="w-full sm:w-auto">
                <CtaButton
                  variant="saffron"
                  size="md"
                  fullWidth
                  onClick={() => handleActionNav("enquiry")}
                  iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
                >
                  Calculate Enquiry
                </CtaButton>
              </div>

              <div className="w-full sm:w-auto">
                <CtaButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => handleActionNav("studio")}
                >
                  Compare Before & After
                </CtaButton>
              </div>
            </div>

            {/* Apple-Style Clean Trust Metrics */}
            <div className="mt-10 grid w-full grid-cols-2 gap-x-4 gap-y-6 border-t border-stone-900/10 pt-7 text-center sm:mt-12 sm:grid-cols-4 sm:gap-6 lg:text-left">
              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[28px]">
                  2,500+
                </div>
                <div className="mt-1 text-[13px] font-medium text-stone-500">
                  Happy Homes
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[28px]">
                  4.9<span className="ml-0.5 text-[#EA580C]">★</span>
                </div>
                <div className="mt-1 text-[13px] font-medium text-stone-500">
                  Google Rating
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[28px]">
                  5 Zones
                </div>
                <div className="mt-1 text-[13px] font-medium text-stone-500">
                  Specialized Care
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[28px]">
                  100%
                </div>
                <div className="mt-1 text-[13px] font-medium text-stone-500">
                  Eco-Safe & Acid-Free
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="w-full rounded-[1.5rem] border border-stone-900/10 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(24,24,27,0.12)] sm:rounded-[2rem] sm:p-4">
              {/* Image Slider (Zero inner slide padding - Edge-to-Edge Full Bleed) */}
              <div
                onMouseEnter={() => setSwiperPaused(true)}
                onMouseLeave={() => setSwiperPaused(false)}
                onMouseDown={handlePointerDown}
                onMouseUp={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchEnd={handlePointerUp}
                className="group/slider relative h-[350px] w-full cursor-grab select-none overflow-hidden rounded-2xl border border-stone-900/10 bg-[#F3EDE2] active:cursor-grabbing sm:h-[410px] sm:rounded-[1.35rem]"
              >
                {/* Horizontal Sliding Track */}
                <div
                  className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translate3d(-${swiperIndex * 100}%, 0, 0)`,
                  }}
                >
                  {zones.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => goToSlide(idx)}
                      className="relative h-full w-full flex-shrink-0 cursor-pointer overflow-hidden"
                    >
                      <img
                        src={item.imageUrl}
                        alt={`${item.label} Spotless Deep Clean`}
                        draggable={false}
                        className="h-full w-full origin-bottom scale-[1.16] object-cover object-bottom brightness-[1.03] contrast-[1.03] saturate-[1.1] transition-transform duration-700"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white sm:bottom-5 sm:left-5">
                        <div className="text-sm font-semibold tracking-tight drop-shadow sm:text-base">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Apple-Style Frosted Glass Previous Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(swiperIndex - 1);
                  }}
                  aria-label="Previous room slide"
                  className="absolute left-3.5 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/30 text-white shadow-[0_4px_16px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/45 active:scale-95 sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-4 w-4 stroke-[2.25] sm:h-[18px] sm:w-[18px]" />
                </button>

                {/* Apple-Style Frosted Glass Next Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(swiperIndex + 1);
                  }}
                  aria-label="Next room slide"
                  className="absolute right-3.5 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/30 text-white shadow-[0_4px_16px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/45 active:scale-95 sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-4 w-4 stroke-[2.25] sm:h-[18px] sm:w-[18px]" />
                </button>

                {/* Apple-Style Pagination Pills */}
                <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-2.5 py-1.5 backdrop-blur-md sm:bottom-5 sm:right-5">
                  {zones.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(idx);
                      }}
                      aria-label={`Go to ${item.shortName}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        idx === swiperIndex
                          ? "w-4 bg-white"
                          : "w-1.5 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Room Quick Pills (Apple-style Light Theme & Common 14px Font) */}
              <div className="flex flex-col items-center gap-3.5 px-1 pt-4">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {zones.map((z, idx) => {
                    const isSelected = idx === swiperIndex;

                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        style={{ fontFamily: "'Mona Sans', sans-serif" }}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[14px] transition-all duration-200 active:scale-[0.97] ${
                          isSelected
                            ? "border border-[#EA580C]/25 bg-orange-500/12 font-semibold text-[#EA580C] shadow-[0_1px_2px_rgba(234,88,12,0.08)]"
                            : "border border-stone-900/10 bg-[#FAF7F2] font-medium text-zinc-700 hover:bg-[#F3EDE2] hover:text-zinc-950"
                        }`}
                      >
                        {z.shortName}
                      </button>
                    );
                  })}
                </div>

                {/* Compare Button (Common 14px Font & Clean Micro-interaction) */}
                <button
                  type="button"
                  onClick={() => handleActionNav("studio")}
                  style={{ fontFamily: "'Mona Sans', sans-serif" }}
                  className="group inline-flex cursor-pointer items-center gap-1.5 pt-0.5 text-center text-[14px] font-semibold text-[#EA580C] transition-colors hover:text-[#D94E07]"
                >
                  <span>Compare Before & After</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
