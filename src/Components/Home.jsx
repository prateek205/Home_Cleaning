import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import CtaButton from "../Utils/CTAButtons";
import "../index.css";

const DEFAULT_HERO_ZONES = [
  {
    id: "living",
    shortName: "Living Hall",
    label: "Living Hall & Sofa",
    price: "Starting ₹799",
    imageUrl: "/homeCleaningImages/hero-1.avif",
  },
  {
    id: "kitchen",
    shortName: "Kitchen",
    label: "Modular Kitchen & Chimney",
    price: "Starting ₹1,199",
    imageUrl: "/homeCleaningImages/hero-4.avif",
  },
  {
    id: "bathroom",
    shortName: "Bathroom",
    label: "Bathroom Descaling",
    price: "Starting ₹699",
    imageUrl: "/homeCleaningImages/hero-5.avif",
  },
  {
    id: "bedroom",
    shortName: "Bedroom",
    label: "Bedroom & Mattress",
    price: "Starting ₹799",
    imageUrl: "/homeCleaningImages/hero-3.avif",
  },
  {
    id: "balcony",
    shortName: "Balcony",
    label: "Balcony & Terrace",
    price: "Starting ₹599",
    imageUrl: "/homeCleaningImages/hero-2.avif",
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

  const activeZone = zones[swiperIndex] || zones[0];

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
    <section className="relative py-10 sm:py-12 lg:py-16 xl:py-20 bg-[#FAF7F2] text-zinc-900 overflow-hidden font-mona">
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[440px] h-[440px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="pointer-events-none absolute top-40 right-1/5 w-[380px] h-[380px] rounded-full bg-amber-500/10 blur-3xl" />

      {/* Main Container */}

      <div className="relative z-10 mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
        <div className="grid grid-cols-1 items-center justify-items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN */}
          <div className="mx-auto flex w-full max-w-[620px] flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="w-full text-center text-[2.5rem] font-bold leading-[1.06] tracking-[-0.035em] text-[#1C1917] sm:text-6xl xl:text-[4.65rem] lg:text-left">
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
            <p className="mx-auto mt-6 max-w-xl text-center text-base leading-relaxed text-stone-600 sm:text-xl lg:mx-0 lg:text-left lg:text-[1.25rem]">
              Precision deep cleaning for balconies, kitchens, washrooms,
              bedrooms, and living halls. Eco-safe solutions &amp; machine
              buffing delivered with devotional care.
            </p>

            {/* CTA Buttons */}
            <div className="home-cta-buttons mt-8 flex w-full flex-row items-center justify-center gap-2 sm:mt-9 sm:gap-3 lg:justify-start">
              <div className="min-w-0 flex-1">
                <CtaButton
                  variant="saffron"
                  size="sm"
                  onClick={() => handleActionNav("enquiry")}
                  iconRight={
                    <ArrowRight className="cta-arrow h-3.5 w-3.5 shrink-0 sm:h-5 sm:w-5" />
                  }
                >
                  <span className="block whitespace-nowrap text-[10px] min-[375px]:text-[11px] sm:text-sm">
                    Calculate Enquiry
                  </span>
                </CtaButton>
              </div>

              <div className="min-w-0 flex-1">
                <CtaButton
                  variant="outline"
                  size="sm"
                  onClick={() => handleActionNav("studio")}
                >
                  <span className="block whitespace-nowrap text-[10px] min-[375px]:text-[11px] sm:text-sm">
                    Compare Before &amp; After
                  </span>
                </CtaButton>
              </div>
            </div>

            {/* Trust Metrics */}
            <div className="mt-9 grid w-full grid-cols-2 gap-x-3 gap-y-5 border-t border-stone-900/10 pt-6 text-center sm:mt-11 sm:grid-cols-4 sm:gap-5 sm:pt-7 lg:text-left">
              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-zinc-900 sm:text-3xl">
                  2,500+
                </div>
                <div className="mt-1 text-xs font-medium text-stone-600">
                  Happy Homes
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-orange-700 sm:text-3xl">
                  4.9★
                </div>
                <div className="mt-1 text-xs font-medium text-stone-600">
                  Google Rating
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-zinc-900 sm:text-3xl">
                  5 Zones
                </div>
                <div className="mt-1 text-xs font-medium text-stone-600">
                  Specialized Care
                </div>
              </div>

              <div>
                <div className="text-2xl font-bold tracking-[-0.03em] text-emerald-700 sm:text-3xl">
                  100%
                </div>
                <div className="mt-1 text-xs font-medium text-stone-600">
                  Eco-Safe &amp; Acid-Free
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="w-full rounded-[1.5rem] border border-stone-900/10 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(24,24,27,0.12)] transition-transform duration-500 hover:scale-[1.008] sm:rounded-[2rem] sm:p-5">
              {/* Image Slider */}
              <div
                onMouseEnter={() => setSwiperPaused(true)}
                onMouseLeave={() => setSwiperPaused(false)}
                onMouseDown={handlePointerDown}
                onMouseUp={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchEnd={handlePointerUp}
                className="relative h-[350px] w-full cursor-grab select-none overflow-hidden rounded-2xl border border-stone-900/10 bg-[#F3EDE2] active:cursor-grabbing sm:h-[410px]"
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
                      className="flex h-full w-full flex-shrink-0 cursor-pointer items-center justify-center p-2 sm:p-2.5"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-xl border border-stone-900/10 bg-white shadow-md">
                        <img
                          src={item.imageUrl}
                          alt={`${item.label} Spotless Deep Clean`}
                          draggable={false}
                          className="animate-ken-burns h-full w-full object-cover brightness-[1.04] contrast-[1.04] saturate-[1.12]"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                          <div>
                            <div className="text-sm font-bold tracking-tight drop-shadow sm:text-base">
                              {item.label}
                            </div>

                            <div className="text-[11px] font-medium text-white/85">
                              Swipe sideways or compare Before &amp; After
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleActionNav("studio");
                            }}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md transition-colors hover:bg-orange-600"
                            aria-label={`Inspect ${item.label}`}
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Previous Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(swiperIndex - 1);
                  }}
                  aria-label="Previous room slide"
                  className="absolute left-3 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-900/10 bg-white/90 text-zinc-900 shadow-md backdrop-blur-md transition-transform hover:scale-105 hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(swiperIndex + 1);
                  }}
                  aria-label="Next room slide"
                  className="absolute right-3 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-900/10 bg-white/90 text-zinc-900 shadow-md backdrop-blur-md transition-transform hover:scale-105 hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* Pagination */}
                <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md">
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
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Room Quick Pills */}
              <div className="flex flex-col items-center gap-3 px-1 pt-3.5">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {zones.map((z, idx) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                        idx === swiperIndex
                          ? "bg-zinc-900 text-white shadow-sm"
                          : "bg-[#F3EDE2] text-zinc-800 hover:bg-stone-900/10"
                      }`}
                    >
                      {z.shortName}
                    </button>
                  ))}
                </div>

                {/* Compare Button */}
                <button
                  type="button"
                  onClick={() => handleActionNav("studio")}
                  className="cursor-pointer text-center text-xs font-semibold text-orange-700 hover:underline"
                >
                  Compare Before &amp; After →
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
