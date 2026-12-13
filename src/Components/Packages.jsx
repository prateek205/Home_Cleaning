import React, { useState, useRef } from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

// ===============================
// SECTION NAVIGATION
// ===============================

const scrollToSection = (sectionId) => {
  const targetEl = document.getElementById(sectionId);

  if (!targetEl) {
    console.warn(`Section with id "${sectionId}" was not found.`);
    return false;
  }

  const navbarHeight = 100;

  const targetPosition =
    targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

  window.scrollTo({
    top: Math.max(0, targetPosition),
    behavior: "smooth",
  });

  return true;
};

// ===============================
// SPOTLIGHT TILT CARD COMPONENT
// ===============================

const SpotlightTiltCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);

  const [tiltStyle, setTiltStyle] = useState({
    transform:
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
  });

  const [spotlight, setSpotlight] = useState({
    x: 50,
    y: 50,
    opacity: 0,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 768) return;

    const rect = cardRef.current.getBoundingClientRect();

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 6;
    const rotateX = (0.5 - py) * 6;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(
        2,
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`,
    });

    setSpotlight({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform:
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
    });

    setSpotlight((prev) => ({
      ...prev,
      opacity: 0,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...tiltStyle,
        transition:
          "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
      }}
      className={`relative h-full min-w-0 overflow-hidden ${className}`}
    >
      {/* Spotlight Effect */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(217, 119, 6, 0.12), transparent 70%)`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

// ===============================
// PACKAGE SELECTION BUTTON
// ===============================

const PackageSelectButton = ({ children, onClick, variant = "sand" }) => {
  const variantClasses = {
    sand: "bg-[#F3EDE2] text-zinc-900 hover:bg-[#e9dfcf]",
    saffron: "bg-orange-700 text-white hover:bg-orange-800",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-300 active:scale-[0.98] ${variantClasses[variant]}`}
    >
      <span>{children}</span>

      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
};

// ===============================
// PACKAGES COMPONENT
// ===============================

const Packages = ({ onSelectPackage = () => {}, onNavigate = () => {} }) => {
  // Select package and navigate to quote section
  const handlePackageChoose = (sizeLabel) => {
    console.log("Selected Package:", sizeLabel);

    // Update selected package in parent component
    onSelectPackage(sizeLabel);

    // Scroll to quote section
    const quoteSectionExists = document.getElementById("enquiry");

    if (quoteSectionExists) {
      requestAnimationFrame(() => {
        scrollToSection("enquiry");
      });
    } else {
      console.warn(
        'Quote section with id="enquiry" was not found. Navigating to quote page.',
      );

      onNavigate("enquiry");
    }
  };

  return (
    <div className="overflow-hidden bg-[#FAF7F2] font-mona text-zinc-900 [&_*]:font-mona">
      {/* =========================================================
          SECTION: HOME DEEP-CLEAN PACKAGES
      ========================================================= */}

      <section
        id="packages"
        className="scroll-mt-24 border-t border-stone-900/10 bg-[#F3EDE2] py-10 sm:py-14 md:py-16 lg:py-20 xl:py-24 2xl:py-28"
      >
        {/* Main Container */}

        <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          {/* ================= HEADER ================= */}

          <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11 md:mb-12 lg:mb-14">
            <span className="mb-3 inline-block rounded-full bg-orange-700/10 px-3.5 py-1 text-[11px] font-semibold text-orange-800 sm:text-xs">
              Transparent Packages
            </span>

            <h2 className="text-2xl font-bold tracking-[-0.03em] text-zinc-900 sm:text-3xl md:text-4xl lg:text-5xl">
              Tailored for <span className="text-orange-700">every home.</span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-stone-600 sm:text-sm md:text-base">
              All packages include rotary scrubbing machines, HEPA vacuums,
              ladders, and eco-safe cleaning consumables.
            </p>
          </div>

          {/* ================= PACKAGE CARDS ================= */}

          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-7">
            {/* =====================================
        TIER 1: 1 BHK DEEP CLEAN
    ===================================== */}

            <SpotlightTiltCard className="flex h-full flex-col justify-between rounded-2xl border border-stone-900/10 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-3xl sm:p-6 lg:rounded-[2rem] lg:p-7 xl:p-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-600 sm:text-sm">
                    Compact &amp; Cozy
                  </span>

                  <span className="rounded-full bg-[#F3EDE2] px-2.5 py-1 text-[10px] font-semibold text-zinc-900 sm:px-3 sm:text-xs">
                    2 Experts • 3–4 Hrs
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 sm:text-2xl">
                  1 BHK Deep Clean
                </h3>

                <ul className="mb-7 mt-4 space-y-3 text-xs leading-relaxed text-zinc-800 sm:mb-8 sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>1 Bedroom, Hall, Kitchen &amp; 1 Washroom</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Kitchen Tile Degreasing &amp; Sink Care</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Bathroom Hard-Water Tile Descaling</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Fans, Windows &amp; Balcony Scrubbing</span>
                  </li>
                </ul>
              </div>

              <PackageSelectButton
                variant="sand"
                onClick={() => handlePackageChoose("1 BHK")}
              >
                Select 1 BHK
              </PackageSelectButton>
            </SpotlightTiltCard>

            {/* =====================================
        TIER 2: 2 BHK ROYAL CLEAN
    ===================================== */}

            <SpotlightTiltCard className="relative flex h-full flex-col justify-between rounded-2xl border-2 border-orange-700 bg-white p-5 shadow-[0_16px_40px_-15px_rgba(194,65,12,0.2)] transition-shadow duration-300 sm:rounded-3xl sm:p-6 lg:rounded-[2rem] lg:p-7 xl:p-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-700 px-3 py-1 text-[10px] font-bold text-white sm:text-[11px]">
                    <Sparkles className="h-3 w-3" />
                    <span>Most Popular</span>
                  </span>

                  <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-orange-800 sm:px-3 sm:text-xs">
                    3 Experts • 4–5 Hrs
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 sm:text-2xl">
                  2 BHK Royal Clean
                </h3>

                <ul className="mb-7 mt-4 space-y-3 text-xs leading-relaxed text-zinc-900 sm:mb-8 sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>2 Bedrooms, Hall, Kitchen &amp; 2 Washrooms</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Machine Floor Scrubbing &amp; Mirror Buffing</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Dry Vacuuming of Sofa, Curtains &amp; Mattress</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Balcony Pressure Wash &amp; Railing Polish</span>
                  </li>
                </ul>
              </div>

              <PackageSelectButton
                variant="saffron"
                onClick={() => handlePackageChoose("2 BHK")}
              >
                Select 2 BHK
              </PackageSelectButton>
            </SpotlightTiltCard>

            {/* =====================================
        TIER 3: 3 BHK / VILLA LUXURY
    ===================================== */}

            <SpotlightTiltCard className="flex h-full flex-col justify-between rounded-2xl border border-stone-900/10 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-3xl sm:p-6 lg:rounded-[2rem] lg:p-7 xl:p-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-600 sm:text-sm">
                    Grand Residence
                  </span>

                  <span className="rounded-full bg-[#F3EDE2] px-2.5 py-1 text-[10px] font-semibold text-zinc-900 sm:px-3 sm:text-xs">
                    4–5 Experts • 6–7 Hrs
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 sm:text-2xl">
                  3 BHK / Villa Luxury
                </h3>

                <ul className="mb-7 mt-4 space-y-3 text-xs leading-relaxed text-zinc-800 sm:mb-8 sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>3+ Bedrooms, Dining, Kitchen &amp; 3 Washrooms</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Wardrobe Exterior &amp; Loft Deep Dusting</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Hospital-Grade Steam Disinfection Included</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Dedicated On-Site Quality Supervisor</span>
                  </li>
                </ul>
              </div>

              <PackageSelectButton
                variant="sand"
                onClick={() => handlePackageChoose("3 BHK")}
              >
                Select 3 BHK / Villa
              </PackageSelectButton>
            </SpotlightTiltCard>
          </div>

          {/* ================= CUSTOM INQUIRY BANNER ================= */}

          <div className="mt-7 flex flex-col items-center justify-between gap-5 rounded-2xl border border-stone-900/10 bg-white p-5 text-center shadow-sm sm:mt-8 sm:rounded-3xl sm:p-6 md:mt-10 md:p-8 lg:flex-row lg:text-left">
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-orange-700 sm:text-xs">
                Single Room, Sofa Spa, or Commercial Office?
              </div>

              <div className="mt-1 text-base font-bold leading-snug text-zinc-900 sm:text-lg md:text-xl">
                Book individual Kitchen, Washroom, or Sofa Shampooing starting
                at ₹599
              </div>
            </div>

            <div className="w-full shrink-0 sm:w-auto">
              <button
                type="button"
                onClick={() => openWhatsAppMessage()}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-zinc-900 px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-zinc-800 active:scale-[0.98] sm:w-auto"
              >
                <span>Custom Enquiry on WhatsApp</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
