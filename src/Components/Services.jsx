import React, { useState, useRef } from "react";
import { Leaf, Cog, ShieldCheck, Zap } from "lucide-react";
import CTAButtons, { openWhatsAppMessage } from "../Utils/CTAButtons";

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
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(217, 119, 6, 0.12), transparent 70%)`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

const Services = ({ onSelectPackage = () => {}, onNavigate = () => {} }) => {
  const handlePackageChoose = (sizeLabel) => {
    onSelectPackage(sizeLabel);

    const quoteEl = document.getElementById("quote-studio");

    if (quoteEl) {
      quoteEl.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      onNavigate("quote");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full bg-[#FAF7F2] text-zinc-900 overflow-hidden font-mona [&_*]:font-mona">
      {/* =========================================================
          SECTION 1: CRAFTED STANDARDS
      ========================================================= */}

      <section
        id="services"
        className="w-full py-10 sm:py-14 lg:py-20 xl:py-24 border-t border-stone-900/10"
      >
        {/* Main Container - Equal Section Padding */}

        <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          {/* ================= HEADER ================= */}

          <div className="mx-auto mb-9 w-full max-w-3xl text-center sm:mb-11 lg:mb-14">
            <span className="mb-3 inline-block rounded-full bg-orange-700/10 px-3.5 py-1 text-xs font-semibold text-orange-800">
              Crafted Standards
            </span>

            <h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
              Why families trust{" "}
              <span className="text-orange-700">
                Shri Swami Samarth Services
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Hospital-grade hygiene combined with gentle, surface-safe
              machinery for every room in your home.
            </p>
          </div>

          {/* ================= 12 COLUMN ASYMMETRIC BENTO GRID ================= */}

          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-12 lg:gap-6">
            {/* CARD 1 - 7 Columns */}

            <SpotlightTiltCard
              className="
        md:col-span-7
        rounded-2xl sm:rounded-[2rem]
        border border-stone-900/10
        bg-[#F3EDE2]
        p-5 sm:p-7 lg:p-8 xl:p-10
        shadow-sm transition-shadow duration-300
        hover:shadow-xl
      "
            >
              <div className="flex h-full flex-col justify-between">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-stone-900/10 bg-white text-emerald-700 shadow-sm sm:mb-8 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Leaf className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 sm:text-xs">
                    100% Child &amp; Pet Safe
                  </span>

                  <h3 className="mb-2.5 mt-1 text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl lg:text-3xl">
                    Eco-Safe Hospital-Grade Solutions
                  </h3>

                  <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                    Zero harsh hydrochloric acid fumes. Our pH-balanced,
                    biodegradable solutions eliminate 99.9% germs while
                    protecting Italian marble, granite, and chrome finishes.
                  </p>
                </div>
              </div>
            </SpotlightTiltCard>

            {/* CARD 2 - 5 Columns */}

            <SpotlightTiltCard
              className="
        md:col-span-5
        rounded-2xl sm:rounded-[2rem]
        border border-stone-900/10
        bg-[#F3EDE2]
        p-5 sm:p-7 lg:p-8 xl:p-10
        shadow-sm transition-shadow duration-300
        hover:shadow-xl
      "
            >
              <div className="flex h-full flex-col justify-between">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-stone-900/10 bg-white text-orange-700 shadow-sm sm:mb-8 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Cog className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 sm:text-xs">
                    Industrial Precision
                  </span>

                  <h3 className="mb-2.5 mt-1 text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl">
                    Rotary &amp; Steam Systems
                  </h3>

                  <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                    Single-disc floor scrubbers, high-pressure jets, and dry
                    steam sanitizers restore mirror-like clarity to tiles and
                    upholstery.
                  </p>
                </div>
              </div>
            </SpotlightTiltCard>

            {/* CARD 3 - 5 Columns */}

            <SpotlightTiltCard
              className="
        md:col-span-5
        rounded-2xl sm:rounded-[2rem]
        border border-stone-900/10
        bg-[#F3EDE2]
        p-5 sm:p-7 lg:p-8 xl:p-10
        shadow-sm transition-shadow duration-300
        hover:shadow-xl
      "
            >
              <div className="flex h-full flex-col justify-between">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-stone-900/10 bg-white text-zinc-900 shadow-sm sm:mb-8 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 sm:text-xs">
                    Verified Specialists
                  </span>

                  <h3 className="mb-2.5 mt-1 text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl">
                    Uniformed &amp; Background-Checked
                  </h3>

                  <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                    Punctual, verified professionals guided by a dedicated
                    on-site supervisor with a complete room-by-room quality
                    checklist.
                  </p>
                </div>
              </div>
            </SpotlightTiltCard>

            {/* CARD 4 - 7 Columns */}

            <SpotlightTiltCard
              className="
        md:col-span-7
        rounded-2xl sm:rounded-[2rem]
        border border-stone-900/10
        bg-[#F3EDE2]
        p-5 sm:p-7 lg:p-8 xl:p-10
        shadow-sm transition-shadow duration-300
        hover:shadow-xl
      "
            >
              <div className="flex h-full flex-col justify-between">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-stone-900/10 bg-white text-orange-700 shadow-sm sm:mb-8 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 sm:text-xs">
                    Festive &amp; Griha Pravesh Ready
                  </span>

                  <h3 className="mb-2.5 mt-1 text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl lg:text-3xl">
                    Same-Day Express Slots &amp; Clear Pricing
                  </h3>

                  <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                    Preparing for guests, festivals, or a new home move-in?
                    Reserve morning or afternoon slots with upfront,
                    zero-surprise pricing.
                  </p>
                </div>
              </div>
            </SpotlightTiltCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
