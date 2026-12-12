import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, CheckCircle2, Wand2, MoveHorizontal } from "lucide-react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

const DEFAULT_TRANSFORM_ZONES = {
  balcony: {
    id: "balcony",
    num: "01",
    shortName: "Balcony",
    label: "Balcony & Terrace",
    price: "Starting ₹599",
    beforeImg: "/homeCleaningImages/balcony-1.jpeg",
    afterImg: "/homeCleaningImages/balcony-2.jpeg",
    desc: "Complete removal of monsoon moss, dry leaves, clutter, and dust—leaving your balcony tiles mirror-bright and ready for morning tea.",
    checklist: [
      "Removal of dry leaves, cobwebs, clutter & stagnant grime",
      "High-pressure jet & rotary machine scrubbing of floor tiles",
      "MS railing, glass parapet & outdoor tap descaling",
      "Drain trap cleaning & neat arrangement of flower pots",
    ],
  },

  bedroom: {
    id: "bedroom",
    num: "02",
    shortName: "Bedroom",
    label: "Bedroom & Mattress",
    price: "Starting ₹799",
    beforeImg: "/homeCleaningImages/bedroom-1.jpeg",
    afterImg: "/homeCleaningImages/bedroom-2.jpeg",
    desc: "Deep HEPA mattress vacuuming, hotel-grade bed dressing, wardrobe polishing, and dust-free ceiling fans & window tracks.",
    checklist: [
      "HEPA dry vacuuming of mattress & pillows to remove dust mites",
      "Crisp bedsheet & pillow dressing with fresh room fragrance",
      "Wardrobe exterior, dressing mirror & side-table polishing",
      "Ceiling fan blades, AC unit & window grill wet wiping",
    ],
  },

  kitchen: {
    id: "kitchen",
    num: "03",
    shortName: "Kitchen",
    label: "Modular Kitchen & Chimney",
    price: "Starting ₹1,199",
    beforeImg: "/homeCleaningImages/kitchen-1.jpeg",
    afterImg: "/homeCleaningImages/kitchen-2.jpeg",
    desc: "Heavy-duty food-safe degreasing that cuts through stubborn masala splatters and oil film on wall tiles, gas stove, and granite.",
    checklist: [
      "Wall tile & backsplash sticky oil/masala degreasing",
      "Gas stove burners, pan supports & chimney hood detailing",
      "Black granite countertop buffing & steel sink sanitization",
      "Masala jar exterior wiping & anti-bacterial floor mopping",
    ],
  },

  bathroom: {
    id: "bathroom",
    num: "04",
    shortName: "Bathroom",
    label: "Bathroom Descaling",
    price: "Starting ₹699",
    beforeImg: "/homeCleaningImages/washroom-1.jpeg",
    afterImg: "/homeCleaningImages/washroom-2.jpeg",
    desc: "Acid-free removal of stubborn hard-water stains, limescale, and yellow deposits—restoring sparkling white tiles and mirror-finish taps.",
    checklist: [
      "Acid-free hard-water scale & yellow stain removal from tiles",
      "WC commode & washbasin hospital-grade germicidal sanitization",
      "Chrome shower head, mixer & health faucet mirror polish",
      "Mirror glass, exhaust fan & drain trap deep cleaning",
    ],
  },

  living: {
    id: "living",
    num: "05",
    shortName: "Living Hall",
    label: "Living Hall & Sofa",
    price: "Starting ₹799",
    beforeImg: "/homeCleaningImages/hall-1.png",
    afterImg: "/homeCleaningImages/hall-2.png",
    desc: "Deep sofa fabric vacuuming & shampooing, glass center-table polishing, and high-gloss vitrified floor buffing for a welcoming living room.",
    checklist: [
      "HEPA vacuuming & foam shampooing of L-shaped / 5-seater sofa",
      "Glass center table, TV cabinet & showcase streak-free shine",
      "Ceiling cobwebs, chandelier & curtain rod dusting",
      "High-gloss vitrified tile buffing & fresh floral presentation",
    ],
  },
};

const Transform = ({
  zones = DEFAULT_TRANSFORM_ZONES,
  onNavigate = () => {},
}) => {
  const [activeZoneId, setActiveZoneId] = useState("balcony");
  const [sliderPct, setSliderPct] = useState(50);
  const [autoSweep, setAutoSweep] = useState(false);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef(null);

  const activeZone = zones[activeZoneId] || zones.balcony;

  // ==========================================
  // AUTO-COMPARE SWEEP ANIMATION
  // ==========================================

  useEffect(() => {
    if (!autoSweep) return;

    let rafId;
    let phase = 0;

    const tick = () => {
      phase += 0.024;
      setSliderPct(50 + Math.sin(phase) * 34);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [autoSweep]);

  // ==========================================
  // UPDATE SLIDER FROM POINTER POSITION
  // ==========================================

  const updateFromClientX = useCallback((clientX) => {
    if (!stageRef.current) return;

    const rect = stageRef.current.getBoundingClientRect();

    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(3, Math.min(97, rawPct));

    setSliderPct(clamped);
  }, []);

  // ==========================================
  // MOUSE / TOUCH DRAG LISTENERS
  // ==========================================

  useEffect(() => {
    if (!dragging) return;

    const handleMouseMove = (e) => updateFromClientX(e.clientX);

    const handleTouchMove = (e) => {
      if (e.touches[0]) {
        updateFromClientX(e.touches[0].clientX);
      }
    };

    const stopDrag = () => setDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDrag);

    window.addEventListener("touchmove", handleTouchMove, {
      passive: true,
    });

    window.addEventListener("touchend", stopDrag);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [dragging, updateFromClientX]);

  // ==========================================
  // START SLIDER DRAG
  // ==========================================

  const startDrag = (clientX) => {
    setDragging(true);
    setAutoSweep(false);
    updateFromClientX(clientX);
  };

  // ==========================================
  // ZONE SELECTOR
  // ==========================================

  const handleZoneClick = (id) => {
    setAutoSweep(false);
    setSliderPct(50);
    setActiveZoneId(id);
  };

  // ==========================================
  // NAVIGATE TO QUOTE SECTION
  // ==========================================

  const handleGoToQuote = () => {
    const quoteEl = document.getElementById("enquiry");

    if (quoteEl) {
      const navbarHeight = 100;

      const targetPosition =
        quoteEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });
    } else {
      // Fallback for another page or route
      onNavigate("enquiry");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="studio"
      className="w-full overflow-hidden border-t border-stone-900/10 bg-[#F3EDE2] py-10 font-mona text-zinc-900 sm:py-14 lg:py-20 xl:py-28 [&_*]:font-mona"
    >
      {/* ==========================================
          SCOPED KEYFRAMES
      ========================================== */}

      <style>{`
        @keyframes kenBurnsSlow {
          0% { transform: scale(1); }
          100% { transform: scale(1.045); }
        }

        .animate-ken-burns {
          animation: kenBurnsSlow 14s ease-in-out infinite alternate;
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
      `}</style>

      {/* ==========================================
          MAIN CONTAINER
      ========================================== */}

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        {/* SECTION HEADER */}

        <div className="mx-auto mb-8 w-full max-w-3xl text-center sm:mb-10 lg:mb-12">
          <span className="mb-3 inline-block rounded-full bg-orange-700/10 px-3.5 py-1 text-xs font-semibold text-orange-800">
            5-Zone Transformation Studio
          </span>

          <h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
            See the{" "}
            <span className="text-orange-700">spotless difference.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Switch between all 5 home zones below and drag the divider handle to
            inspect every corner before and after deep cleaning.
          </p>
        </div>

        {/* ==========================================
            ZONE SELECTOR
        ========================================== */}

        <div className="mb-7 flex w-full justify-center sm:mb-9 lg:mb-10">
          <div className="inline-flex w-full max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-stone-900/10 bg-white/90 p-1.5 shadow-sm backdrop-blur-md sm:w-auto sm:rounded-full">
            {Object.values(zones).map((z) => {
              const isActive = z.id === activeZoneId;

              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => handleZoneClick(z.id)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-full px-3.5 py-2.5 text-[11px] font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                    isActive
                      ? "scale-[1.03] bg-zinc-900 text-white shadow-md"
                      : "bg-transparent text-zinc-700 hover:bg-[#F3EDE2]/70 hover:text-zinc-900"
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? "mr-1.5 text-amber-400"
                        : "mr-1.5 text-orange-700"
                    }
                  >
                    {z.num}.
                  </span>

                  {z.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* ==========================================
            MAIN BEFORE / AFTER COMPARISON CARD
        ========================================== */}

        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-5 rounded-2xl border border-stone-900/10 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(24,24,27,0.08)] sm:gap-7 sm:rounded-[2rem] sm:p-5 lg:grid-cols-12 lg:gap-8 lg:p-8 xl:p-10">
          {/* LEFT COLUMN - BEFORE / AFTER SLIDER */}

          <div className="w-full min-w-0 lg:col-span-7">
            <div
              ref={stageRef}
              onMouseDown={(e) => startDrag(e.clientX)}
              onTouchStart={(e) =>
                e.touches[0] && startDrag(e.touches[0].clientX)
              }
              className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-stone-900/10 bg-[#F3EDE2] touch-pan-y sm:aspect-[16/10] sm:rounded-2xl"
            >
              {/* BEFORE LAYER */}

              <div className="relative h-full w-full overflow-hidden">
                <img
                  src={activeZone.beforeImg}
                  alt={`${activeZone.label} Before Cleaning`}
                  draggable={false}
                  className="h-full w-full object-cover sepia-[0.28] contrast-[0.9] brightness-[0.82] saturate-[0.75]"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-900/45 via-amber-950/15 to-transparent" />
              </div>

              {/* AFTER LAYER */}

              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 0 0 ${sliderPct}%)`,
                }}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={activeZone.afterImg}
                    alt={`${activeZone.label} After Deep Cleaning`}
                    draggable={false}
                    className="animate-ken-burns h-full w-full object-cover brightness-[1.04] contrast-[1.04] saturate-[1.12]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-amber-100/15" />
                </div>
              </div>

              {/* VERTICAL DIVIDER HANDLE */}

              <div
                className="absolute bottom-0 top-0 z-30 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,0.4)]"
                style={{ left: `${sliderPct}%` }}
              >
                <div
                  className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-stone-900/15 bg-white/95 text-zinc-900 shadow-xl backdrop-blur-md transition-transform duration-200 ${
                    dragging
                      ? "scale-115 ring-4 ring-amber-500/25"
                      : "hover:scale-105"
                  }`}
                >
                  <MoveHorizontal className="h-5 w-5 text-orange-700" />
                </div>
              </div>
            </div>

            {/* AUTO-SWEEP CONTROL BAR */}

            <div className="mt-3 flex flex-col flex-wrap items-center justify-between gap-3 px-1 text-center sm:mt-4 sm:flex-row sm:text-left">
              <button
                type="button"
                onClick={() => setAutoSweep((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  autoSweep
                    ? "border-orange-700 bg-orange-700 text-white"
                    : "border-stone-900/10 bg-[#F3EDE2] text-zinc-900 hover:bg-stone-900/10"
                }`}
              >
                <Wand2 className="h-3.5 w-3.5" />

                <span>
                  {autoSweep ? "Stop Auto-Sweep" : "Auto-Compare Sweep"}
                </span>
              </button>

              <span className="text-xs font-medium text-stone-500">
                Slide left for Before • Slide right for After
              </span>
            </div>

            {/* CLEANING EQUIPMENT STRIP */}

            <div className="relative mt-3 flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-stone-900/10 bg-gradient-to-r from-[#FAF7F2] via-white to-[#F3EDE2] px-2.5 py-2.5 shadow-sm sm:mt-4 sm:gap-4 sm:rounded-2xl sm:px-3.5">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="relative flex h-12 w-48 flex-shrink-0 items-end overflow-hidden sm:w-56">
                  <div className="animate-trail-shine absolute bottom-1 left-3 h-1.5 rounded-full bg-gradient-to-r from-amber-400/30 via-emerald-400/70 to-amber-300" />

                  <div className="animate-machine-glide relative z-10 flex items-end">
                    <svg
                      viewBox="0 0 84 64"
                      className="h-11 w-14 drop-shadow-sm"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M16 8 L26 8 L34 38"
                        stroke="#18181B"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <rect
                        x="20"
                        y="14"
                        width="12"
                        height="18"
                        rx="4"
                        fill="#EA580C"
                      />

                      <rect
                        x="22"
                        y="17"
                        width="8"
                        height="5"
                        rx="1.5"
                        fill="#FDE68A"
                      />

                      <rect
                        x="30"
                        y="32"
                        width="24"
                        height="14"
                        rx="5"
                        fill="#18181B"
                      />

                      <rect
                        x="34"
                        y="35"
                        width="16"
                        height="4"
                        rx="2"
                        fill="#F59E0B"
                      />

                      <circle
                        cx="27"
                        cy="48"
                        r="5"
                        fill="#3F3F46"
                        stroke="#18181B"
                        strokeWidth="2"
                      />

                      <circle cx="27" cy="48" r="1.8" fill="#E4E4E7" />

                      <ellipse
                        cx="46"
                        cy="53"
                        rx="18"
                        ry="4.5"
                        fill="#D97706"
                        className="animate-pad-spin"
                      />

                      <ellipse
                        cx="46"
                        cy="55.5"
                        rx="20"
                        ry="3"
                        fill="#15803D"
                        opacity="0.85"
                      />

                      <path
                        className="sparkle-glint"
                        d="M70 40 L72 45 L77 47 L72 49 L70 54 L68 49 L63 47 L68 45 Z"
                        fill="#F59E0B"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-shrink-0 items-center gap-2.5 border-l border-stone-900/10 pl-2">
                <svg
                  viewBox="0 0 64 64"
                  className="h-11 w-11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 34 L34 34 L31 56 C30.8 57.5 29.5 58.5 28 58.5 L14 58.5 C12.5 58.5 11.2 57.5 11 56 L8 34 Z"
                    fill="#C2410C"
                  />

                  <rect
                    x="7"
                    y="31"
                    width="28"
                    height="4"
                    rx="2"
                    fill="#9A3412"
                  />

                  <path
                    d="M11 32 C11 24, 31 24, 31 32"
                    stroke="#57534E"
                    strokeWidth="2"
                    fill="none"
                  />

                  <g className="animate-mop-swish">
                    <line
                      x1="46"
                      y1="6"
                      x2="46"
                      y2="46"
                      stroke="#18181B"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <rect
                      x="43.5"
                      y="14"
                      width="5"
                      height="9"
                      rx="2"
                      fill="#F59E0B"
                    />

                    <ellipse cx="46" cy="48" rx="9" ry="3.5" fill="#EA580C" />

                    <path
                      d="M36 50 Q46 61 56 50 L58 56 Q46 62 34 56 Z"
                      fill="#FFFFFF"
                      stroke="#D6D3D1"
                      strokeWidth="1.2"
                    />
                  </g>

                  <path
                    className="sparkle-glint"
                    d="M55 18 L56.5 22 L60.5 23.5 L56.5 25 L55 29 L53.5 25 L49.5 23.5 L53.5 22 Z"
                    fill="#15803D"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* ==========================================
              RIGHT COLUMN - ZONE DETAILS
          ========================================== */}

          <div className="flex min-w-0 w-full flex-col items-center space-y-4 text-center sm:space-y-5 lg:col-span-5 lg:items-stretch lg:text-left">
            {/* ZONE & PRICE */}

            <div className="flex w-full flex-wrap items-center justify-center gap-2 lg:justify-between">
              <span className="rounded-full bg-orange-700/10 px-3 py-1 text-xs font-bold text-orange-800">
                Zone {activeZone.num}
              </span>

              <span className="rounded-full bg-emerald-700/10 px-3.5 py-1 text-xs font-bold text-emerald-800">
                {activeZone.price}
              </span>
            </div>

            {/* ZONE HEADING */}

            <h3 className="w-full text-center text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl lg:text-left lg:text-3xl">
              {activeZone.label}
            </h3>

            {/* ZONE DESCRIPTION */}

            <p className="w-full max-w-2xl text-center text-sm leading-relaxed text-stone-600 sm:text-base lg:text-left">
              {activeZone.desc}
            </p>

            {/* CHECKLIST */}

            <div className="w-full space-y-3 rounded-xl border border-stone-900/10 bg-[#FAF7F2] p-3.5 text-left sm:rounded-2xl sm:p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-900">
                What’s Included in Deep Clean:
              </div>

              <ul className="space-y-2.5 text-xs text-zinc-800 sm:text-sm">
                {activeZone.checklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-700" />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ==========================================
                ACTION BUTTONS
            ========================================== */}

            <div className="flex w-full flex-col justify-center gap-3 pt-1 sm:flex-row lg:justify-start">
              {/* CALCULATE FULL HOME PRICE */}

              <button
                type="button"
                onClick={handleGoToQuote}
                className="group flex min-h-12 flex-1 items-center justify-center gap-3 rounded-xl bg-zinc-900 px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-700 active:scale-[0.98]"
              >
                <span>Calculate Full Home Price</span>

                <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* ASK ON WHATSAPP */}

              <button
                type="button"
                onClick={() => openWhatsAppMessage()}
                className="group flex min-h-12 flex-1 items-center justify-center gap-3 rounded-xl bg-[#F3EDE2] px-5 py-3.5 text-sm font-bold text-zinc-900 transition-all duration-300 hover:bg-orange-700 hover:text-white active:scale-[0.98]"
              >
                <span>Ask on WhatsApp</span>

                <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transform;
