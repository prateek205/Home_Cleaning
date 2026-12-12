import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import CtaButton from "../Utils/CTAButtons";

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
      {/* Component Animations */}
      <style>{`
        @keyframes liquidShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .text-liquid-saffron {
          background: linear-gradient(
            110deg,
            #C2410C 0%,
            #EA580C 28%,
            #F59E0B 50%,
            #D97706 72%,
            #9A3412 100%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: #C2410C;
          animation: liquidShimmer 6s ease-in-out infinite;
        }

        @keyframes cursorPulse {
          0%, 100% {
            opacity: 0.95;
            transform: scaleY(1);
          }
          50% {
            opacity: 0.15;
            transform: scaleY(0.92);
          }
        }

        .typing-caret {
          display: inline-block;
          width: 3px;
          height: 0.86em;
          margin-left: 5px;
          vertical-align: -0.08em;
          border-radius: 2px;
          background: linear-gradient(180deg, #C2410C, #F59E0B);
          animation: cursorPulse 1.3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes charGlideIn {
          0% {
            opacity: 0.35;
            transform: translateY(3px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .typed-char {
          display: inline-block;
          animation: charGlideIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes kenBurnsSlow {
          0% { transform: scale(1); }
          100% { transform: scale(1.045); }
        }

        .animate-ken-burns {
          animation: kenBurnsSlow 14s ease-in-out infinite alternate;
        }

        @keyframes sparkleTwinkle {
          0%, 100% {
            opacity: 0.25;
            transform: scale(0.75) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.2) rotate(15deg);
          }
        }

        .sparkle-glint {
          animation: sparkleTwinkle 2.6s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        @keyframes appleLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }

        .animate-apple-levitate {
          animation: appleLevitate 4.8s ease-in-out infinite;
        }

        @keyframes machineSweepGlide {
          0%, 100% {
            transform: translateX(0px) rotate(0deg);
          }
          48% {
            transform: translateX(132px) rotate(1deg);
          }
          50% {
            transform: translateX(132px) scaleX(-1);
          }
          98% {
            transform: translateX(0px) scaleX(-1);
          }
        }

        @keyframes mopSwish {
          0%, 100% {
            transform: rotate(-14deg) translateY(0px);
          }
          50% {
            transform: rotate(14deg) translateY(-3px);
          }
        }

        @keyframes padSpin {
          0% { transform: scaleX(1); }
          50% { transform: scaleX(0.78); }
          100% { transform: scaleX(1); }
        }

        @keyframes trailShine {
          0%, 100% {
            width: 18px;
            opacity: 0.35;
          }
          50% {
            width: 152px;
            opacity: 0.9;
          }
        }

        .animate-machine-glide {
          animation: machineSweepGlide 7.5s ease-in-out infinite;
        }

        .animate-mop-swish {
          transform-origin: 50% 10%;
          animation: mopSwish 2.8s ease-in-out infinite;
        }

        .animate-pad-spin {
          transform-box: fill-box;
          transform-origin: center;
          animation: padSpin 0.45s linear infinite;
        }

        .animate-trail-shine {
          animation: trailShine 7.5s ease-in-out infinite;
        }

        /* CTA buttons */
        .home-cta-buttons {
          display: flex;
          flex-direction: row;
          align-items: stretch;
          justify-content: center;
          gap: 8px;
        }

        .home-cta-buttons > div {
          flex: 1 1 0%;
          min-width: 0;
        }

        .home-cta-buttons button,
        .home-cta-buttons a,
        .home-cta-buttons [role="button"] {
          width: 100%;
          min-width: 0;
          box-shadow: 0 3px 10px -7px rgba(154, 52, 18, 0.22) !important;
          filter: none !important;
          transition:
            box-shadow 0.3s ease,
            transform 0.3s ease;
        }

        .home-cta-buttons button:hover,
        .home-cta-buttons a:hover,
        .home-cta-buttons [role="button"]:hover {
          box-shadow: 0 5px 12px -8px rgba(154, 52, 18, 0.3) !important;
        }

        @media (min-width: 640px) {
          .home-cta-buttons {
            gap: 12px;
          }
        }

        @media (min-width: 1024px) {
          .home-cta-buttons {
            justify-content: flex-start;
          }

          .home-cta-buttons > div {
            flex: 0 1 auto;
          }

          .home-cta-buttons button,
          .home-cta-buttons a,
          .home-cta-buttons [role="button"] {
            width: auto;
          }
        }
      `}</style>

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[440px] h-[440px] rounded-full bg-orange-500/10 blur-3xl" />

      <div className="pointer-events-none absolute top-40 right-1/5 w-[380px] h-[380px] rounded-full bg-amber-500/10 blur-3xl" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center justify-items-center">
          {/* LEFT COLUMN */}
          <div className="w-full max-w-[620px] mx-auto flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="w-full font-bold text-center lg:text-left text-[2.5rem] sm:text-6xl xl:text-[4.65rem] leading-[1.06] tracking-[-0.035em] text-[#1C1917]">
              <span className="block whitespace-nowrap">Clean Home.</span>

              <span className="inline-grid align-bottom mt-1.5">
                <span
                  aria-hidden="true"
                  className="invisible pointer-events-none select-none col-start-1 row-start-1 whitespace-nowrap"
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
            <p className="mx-auto lg:mx-0 max-w-xl text-center lg:text-left text-stone-600 text-base sm:text-xl lg:text-[1.25rem] leading-relaxed mt-6">
              Precision deep cleaning for balconies, kitchens, washrooms,
              bedrooms, and living halls. Eco-safe solutions &amp; machine
              buffing delivered with devotional care.
            </p>

            {/* CTA Buttons - Side by Side */}
            <div className="home-cta-buttons w-full flex flex-row items-center justify-center lg:justify-start gap-2 sm:gap-3 mt-8 sm:mt-9">
              <div className="flex-1 min-w-0">
                <CtaButton
                  variant="saffron"
                  size="sm"
                  onClick={() => handleActionNav("enquiry")}
                  iconRight={
                    <ArrowRight className="cta-arrow w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
                  }
                >
                  <span className="block text-[10px] min-[375px]:text-[11px] sm:text-sm whitespace-nowrap">
                    Calculate Enquiry
                  </span>
                </CtaButton>
              </div>

              <div className="flex-1 min-w-0">
                <CtaButton
                  variant="outline"
                  size="sm"
                  onClick={() => handleActionNav("studio")}
                >
                  <span className="block text-[10px] min-[375px]:text-[11px] sm:text-sm whitespace-nowrap">
                    Compare Before &amp; After
                  </span>
                </CtaButton>
              </div>
            </div>

            {/* Trust Metrics */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-5 sm:gap-5 mt-9 sm:mt-11 pt-6 sm:pt-7 border-t border-stone-900/10 text-center lg:text-left">
              <div>
                <div className="font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-zinc-900">
                  2,500+
                </div>
                <div className="text-xs font-medium text-stone-600 mt-1">
                  Happy Homes
                </div>
              </div>

              <div>
                <div className="font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-orange-700">
                  4.9★
                </div>
                <div className="text-xs font-medium text-stone-600 mt-1">
                  Google Rating
                </div>
              </div>

              <div>
                <div className="font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-zinc-900">
                  5 Zones
                </div>
                <div className="text-xs font-medium text-stone-600 mt-1">
                  Specialized Care
                </div>
              </div>

              <div>
                <div className="font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-emerald-700">
                  100%
                </div>
                <div className="text-xs font-medium text-stone-600 mt-1">
                  Eco-Safe &amp; Acid-Free
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative w-full max-w-[680px] mx-auto">
            <div className="w-full bg-white rounded-[1.5rem] sm:rounded-[2rem] p-3 sm:p-5 border border-stone-900/10 shadow-[0_24px_60px_-18px_rgba(24,24,27,0.12)] transition-transform duration-500 hover:scale-[1.008]">
              {/* Image Slider */}
              <div
                onMouseEnter={() => setSwiperPaused(true)}
                onMouseLeave={() => setSwiperPaused(false)}
                onMouseDown={handlePointerDown}
                onMouseUp={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchEnd={handlePointerUp}
                className="relative w-full h-[350px] sm:h-[410px] rounded-2xl overflow-hidden border border-stone-900/10 bg-[#F3EDE2] select-none cursor-grab active:cursor-grabbing"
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
                      className="w-full h-full flex-shrink-0 p-2 sm:p-2.5 flex items-center justify-center cursor-pointer"
                    >
                      <div className="relative w-full h-full rounded-xl overflow-hidden border border-stone-900/10 bg-white shadow-md">
                        <img
                          src={item.imageUrl}
                          alt={`${item.label} Spotless Deep Clean`}
                          draggable={false}
                          className="w-full h-full object-cover animate-ken-burns brightness-[1.04] contrast-[1.04] saturate-[1.12]"
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                          <div>
                            <div className="text-sm sm:text-base font-bold tracking-tight drop-shadow">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-white/85 font-medium">
                              Swipe sideways or compare Before &amp; After
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleActionNav("studio");
                            }}
                            className="w-8 h-8 rounded-full bg-white/25 hover:bg-orange-600 backdrop-blur-md flex items-center justify-center text-white transition-colors cursor-pointer"
                            aria-label={`Inspect ${item.label}`}
                          >
                            <ArrowRight className="w-4 h-4" />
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-stone-900/10 shadow-md flex items-center justify-center text-zinc-900 transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(swiperIndex + 1);
                  }}
                  aria-label="Next room slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-stone-900/10 shadow-md flex items-center justify-center text-zinc-900 transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Pagination */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md">
                  {zones.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(idx);
                      }}
                      aria-label={`Go to ${item.shortName}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === swiperIndex
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Room Quick Pills */}

              {/* Bottom Room Quick Pills */}
              <div className="pt-3.5 px-1 flex flex-col items-center gap-3">
                {/* Room Quick Pills */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {zones.map((z, idx) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        idx === swiperIndex
                          ? "bg-zinc-900 text-white shadow-sm"
                          : "bg-[#F3EDE2] text-zinc-800 hover:bg-stone-900/10"
                      }`}
                    >
                      {z.shortName}
                    </button>
                  ))}
                </div>

                {/* Center Compare Button */}
                <button
                  type="button"
                  onClick={() => handleActionNav("studio")}
                  className="text-xs font-semibold text-orange-700 hover:underline cursor-pointer text-center"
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
