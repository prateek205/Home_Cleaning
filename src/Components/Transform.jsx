import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, CheckCircle2, Wand2, MoveHorizontal } from "lucide-react";
import CtaButton, { openWhatsAppMessage } from "../Utils/CTAButtons";
import "../index.css";

const DEFAULT_TRANSFORM_ZONES = {
  balcony: {
    id: "balcony",
    num: "01",
    shortName: "Balcony",
    label: "Balcony & Terrace",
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
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="w-full overflow-hidden border-t border-stone-900/10 bg-[#F3EDE2] py-10 font-mona text-zinc-900 sm:py-14 lg:py-20 xl:py-28 [&_*]:font-mona"
    >
      {/* ==========================================
          MAIN CONTAINER
      ========================================== */}
      <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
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

        {/* ZONE SELECTOR (Apple-style Light Segmented Control & Common 14px Font) */}
        <div className="mb-7 flex w-full justify-center sm:mb-9 lg:mb-10">
          <div className="inline-flex w-full max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-stone-900/10 bg-white/90 p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] backdrop-blur-md sm:w-auto sm:rounded-full">
            {Object.values(zones).map((z) => {
              const isActive = z.id === activeZoneId;

              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => handleZoneClick(z.id)}
                  aria-pressed={isActive}
                  style={{ fontFamily: "'Mona Sans', sans-serif" }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[14px] transition-all duration-200 active:scale-[0.97] ${
                    isActive
                      ? "bg-orange-500/12 font-semibold text-[#EA580C] border border-[#EA580C]/25 shadow-[0_1px_2px_rgba(234,88,12,0.08)]"
                      : "border border-transparent bg-transparent font-medium text-zinc-700 hover:bg-[#FAF7F2] hover:text-zinc-950"
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? "mr-1.5 text-[#EA580C]"
                        : "mr-1.5 text-stone-400"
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

        {/* MAIN BEFORE / AFTER COMPARISON CARD */}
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

            {/* AUTO-SWEEP CONTROL BAR (Common 14px Font & Apple Light Theme) */}
            <div className="mt-3 flex flex-col flex-wrap items-center justify-between gap-3 px-1 text-center sm:mt-4 sm:flex-row sm:text-left">
              <button
                type="button"
                onClick={() => setAutoSweep((prev) => !prev)}
                style={{ fontFamily: "'Mona Sans', sans-serif" }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition-all duration-200 active:scale-[0.98] ${
                  autoSweep
                    ? "border-[#EA580C] bg-[#EA580C] font-semibold text-white shadow-[0_2px_10px_-2px_rgba(234,88,12,0.35)]"
                    : "border-stone-900/12 bg-white/90 font-medium text-zinc-900 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:bg-[#F5EFE6]"
                }`}
              >
                <Wand2 className="h-4 w-4" />
                <span>
                  {autoSweep ? "Stop Auto-Sweep" : "Auto-Compare Sweep"}
                </span>
              </button>

              <span className="text-xs font-medium text-stone-500">
                Slide left for Before • Slide right for After
              </span>
            </div>

            {/* ATTRACTIVE 3D-STYLE CARTOON CLEANING STRIP */}
            <div
              style={{ fontFamily: "'Mona Sans', sans-serif" }}
              className="relative mt-4 flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-stone-900/10 bg-gradient-to-r from-[#FAF7F2] via-white to-[#F5EFE6] px-4 py-3 shadow-[0_6px_20px_-6px_rgba(24,24,27,0.06)] sm:rounded-[1.25rem] sm:px-5"
            >
              {/* Subtle Floor Reflection Line */}
              <div className="pointer-events-none absolute bottom-2 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-transparent via-stone-900/10 to-transparent" />

              {/* LEFT: 3D-Styled Rotary Scrubber Gliding & Leaving Sparkle Trail */}
              <div className="relative flex h-14 min-w-0 flex-1 items-end overflow-hidden">
                {/* Glowing Clean Trail Behind Machine */}
                <div className="animate-trail-shine absolute bottom-1.5 left-2 h-2 rounded-full bg-gradient-to-r from-orange-400/20 via-amber-400/60 to-emerald-400/70 blur-[1px]" />

                {/* Gliding Scrubber Character */}
                <div className="animate-machine-glide relative z-10 flex items-end">
                  <svg
                    viewBox="0 0 110 72"
                    className="h-13 w-20 drop-shadow-[0_6px_10px_rgba(234,88,12,0.18)]"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FB923C" />
                        <stop offset="100%" stopColor="#C2410C" />
                      </linearGradient>
                      <linearGradient
                        id="motorGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#3F3F46" />
                        <stop offset="100%" stopColor="#18181B" />
                      </linearGradient>
                      <linearGradient id="padGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#F59E0B" />
                        <stop offset="50%" stopColor="#FDE68A" />
                        <stop offset="100%" stopColor="#D97706" />
                      </linearGradient>
                    </defs>

                    {/* Ergonomic Handle */}
                    <path
                      d="M18 10 C24 10, 28 12, 31 20 L40 44"
                      stroke="#27272A"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    {/* Soft Orange Grip */}
                    <path
                      d="M14 10 L23 10"
                      stroke="#EA580C"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />

                    {/* Solution Tank with 3D Highlight */}
                    <rect
                      x="23"
                      y="18"
                      width="15"
                      height="21"
                      rx="6"
                      fill="url(#bodyGrad)"
                    />
                    <rect
                      x="26"
                      y="21"
                      width="4"
                      height="13"
                      rx="2"
                      fill="#FFEDD5"
                      opacity="0.65"
                    />

                    {/* Motor Dome */}
                    <rect
                      x="35"
                      y="36"
                      width="28"
                      height="16"
                      rx="8"
                      fill="url(#motorGrad)"
                    />
                    {/* Metallic Accent Stripe */}
                    <rect
                      x="40"
                      y="40"
                      width="18"
                      height="3.5"
                      rx="1.75"
                      fill="#F59E0B"
                    />

                    {/* Cute Wheel */}
                    <circle cx="32" cy="54" r="6" fill="#27272A" />
                    <circle cx="32" cy="54" r="2.5" fill="#F4F4F5" />

                    {/* Spinning Buffing Pad */}
                    <ellipse
                      cx="54"
                      cy="59"
                      rx="22"
                      ry="5"
                      fill="url(#padGrad)"
                      className="animate-pad-spin"
                    />
                    {/* Floor Shine Contact */}
                    <ellipse
                      cx="54"
                      cy="62.5"
                      rx="25"
                      ry="2.5"
                      fill="#10B981"
                      opacity="0.45"
                    />

                    {/* Animated Sparkles Ahead */}
                    <path
                      className="sparkle-glint"
                      d="M86 42 L88.5 48 L94.5 50.5 L88.5 53 L86 59 L83.5 53 L77.5 50.5 L83.5 48 Z"
                      fill="#F59E0B"
                    />
                    <circle
                      cx="97"
                      cy="38"
                      r="2"
                      fill="#EA580C"
                      className="animate-ping"
                    />
                  </svg>
                </div>
              </div>

              {/* CENTER: Subtle Live Tag (Hidden on very small screens) */}
              <div className="hidden flex-col items-center text-center sm:flex">
                <span className="rounded-full border border-[#EA580C]/20 bg-orange-500/8 px-3 py-0.5 text-[11px] font-semibold text-[#EA580C]">
                  Rotary Buff + Eco-Steam
                </span>
                <span className="mt-1 text-[11px] font-medium text-stone-500">
                  99.9% Germ-Free Finish
                </span>
              </div>

              {/* RIGHT: Cute 3D Bucket, Swishing Mop & Floating Bubbles */}
              <div className="relative flex flex-shrink-0 items-center border-l border-stone-900/10 pl-3 sm:pl-4">
                <svg
                  viewBox="0 0 76 72"
                  className="h-13 w-14 drop-shadow-[0_4px_8px_rgba(24,24,27,0.1)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="bucketGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="100%" stopColor="#9A3412" />
                    </linearGradient>
                  </defs>

                  {/* Floating Soap Bubbles */}
                  <circle
                    cx="22"
                    cy="20"
                    r="3.2"
                    fill="#BAE6FD"
                    stroke="#38BDF8"
                    strokeWidth="1"
                    className="bubble-float-1"
                  />
                  <circle
                    cx="32"
                    cy="14"
                    r="2.2"
                    fill="#E0F2FE"
                    stroke="#38BDF8"
                    strokeWidth="1"
                    className="bubble-float-2"
                  />
                  <circle
                    cx="15"
                    cy="27"
                    r="1.8"
                    fill="#FEF3C7"
                    stroke="#F59E0B"
                    strokeWidth="0.8"
                    className="bubble-float-2"
                  />

                  {/* Bucket Handle */}
                  <path
                    d="M12 37 C12 27, 36 27, 36 37"
                    stroke="#57534E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* 3D Bucket Body */}
                  <path
                    d="M10 38 L38 38 L34.5 62 C34.2 64 32.8 65 31 65 L17 65 C15.2 65 13.8 64 13.5 62 L10 38 Z"
                    fill="url(#bucketGrad)"
                  />
                  {/* Bucket Highlight */}
                  <path
                    d="M15 42 L17.5 60"
                    stroke="#FED7AA"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  {/* Bucket Rim */}
                  <rect
                    x="8.5"
                    y="35"
                    width="31"
                    height="4.5"
                    rx="2.25"
                    fill="#7C2D12"
                  />

                  {/* Swishing Microfiber Mop */}
                  <g className="animate-mop-swish">
                    <line
                      x1="54"
                      y1="8"
                      x2="54"
                      y2="50"
                      stroke="#27272A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <rect
                      x="51.2"
                      y="16"
                      width="5.6"
                      height="10"
                      rx="2.8"
                      fill="#F59E0B"
                    />
                    {/* Mop Head Base */}
                    <ellipse cx="54" cy="52" rx="11" ry="4" fill="#EA580C" />
                    {/* Fluffy Microfiber Fringes */}
                    <path
                      d="M42 54 Q54 66 66 54 L68 61 Q54 68 40 61 Z"
                      fill="#FFFFFF"
                      stroke="#E7E5E4"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Green Eco Sparkle */}
                  <path
                    className="sparkle-glint"
                    d="M65 20 L66.8 24.5 L71.2 26.2 L66.8 28 L65 32.5 L63.2 28 L58.8 26.2 L63.2 24.5 Z"
                    fill="#16A34A"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - ZONE DETAILS */}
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

            {/* COMMON CTA ACTION BUTTONS (Unified 14px Mona Sans, Pill Shape, Apple Light Theme) */}
            <div className="flex w-full flex-col justify-center gap-3 pt-1 sm:flex-row lg:justify-start">
              <div className="flex-1">
                <CtaButton
                  variant="saffron"
                  size="md"
                  fullWidth
                  onClick={handleGoToQuote}
                  iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
                >
                  Calculate Full Home Price
                </CtaButton>
              </div>

              <div className="flex-1">
                <CtaButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => openWhatsAppMessage()}
                  iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
                >
                  Ask on WhatsApp
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transform;
