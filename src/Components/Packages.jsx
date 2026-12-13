import React from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import CtaButton, { openWhatsAppMessage } from "../Utils/CTAButtons";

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
// PACKAGES COMPONENT
// ===============================
const Packages = ({ onSelectPackage = () => {}, onNavigate = () => {} }) => {
  const handlePackageChoose = (sizeLabel) => {
    onSelectPackage(sizeLabel);

    const quoteSectionExists = document.getElementById("enquiry");

    if (quoteSectionExists) {
      requestAnimationFrame(() => {
        scrollToSection("enquiry");
      });
    } else {
      onNavigate("enquiry");
    }
  };

  return (
    <div
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="overflow-hidden bg-[#FAF7F2] font-mona text-zinc-900 [&_*]:font-mona"
    >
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
            <span className="mb-3 inline-block rounded-full bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
              Transparent Packages
            </span>

            <h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
              Tailored for <span className="text-[#EA580C]">every home.</span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              All packages include rotary scrubbing machines, HEPA vacuums,
              ladders, and eco-safe cleaning consumables.
            </p>
          </div>

          {/* ================= PACKAGE CARDS ================= */}
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-7">
            {/* =====================================
                TIER 1: 1 BHK DEEP CLEAN
            ===================================== */}
            <div
              style={{ fontFamily: "'Mona Sans', sans-serif" }}
              className="flex h-full flex-col justify-between rounded-2xl border border-stone-900/10 bg-white p-6 shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-900/15 hover:shadow-[0_20px_48px_-16px_rgba(24,24,27,0.11)] sm:rounded-3xl sm:p-7 lg:rounded-[2rem] lg:p-8"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-600 sm:text-sm">
                    Compact & Cozy
                  </span>

                  <span className="rounded-full bg-[#FAF7F2] border border-stone-900/10 px-3 py-1 text-xs font-medium text-zinc-800">
                    2 Experts • 3–4 Hrs
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl">
                  1 BHK Deep Clean
                </h3>

                <ul className="mb-7 mt-5 space-y-3 text-[14px] leading-relaxed text-zinc-700 sm:mb-8">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>1 Bedroom, Hall, Kitchen & 1 Washroom</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Kitchen Tile Degreasing & Sink Care</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Bathroom Hard-Water Tile Descaling</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Fans, Windows & Balcony Scrubbing</span>
                  </li>
                </ul>
              </div>

              <CtaButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => handlePackageChoose("1 BHK")}
                iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
              >
                Select 1 BHK
              </CtaButton>
            </div>

            {/* =====================================
                TIER 2: 2 BHK ROYAL CLEAN (FEATURED)
            ===================================== */}
            <div
              style={{ fontFamily: "'Mona Sans', sans-serif" }}
              className="relative flex h-full flex-col justify-between rounded-2xl border-2 border-[#EA580C] bg-white p-6 shadow-[0_18px_44px_-16px_rgba(234,88,12,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_52px_-16px_rgba(234,88,12,0.24)] sm:rounded-3xl sm:p-7 lg:rounded-[2rem] lg:p-8"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Most Popular</span>
                  </span>

                  <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-[#EA580C]">
                    3 Experts • 4–5 Hrs
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl">
                  2 BHK Royal Clean
                </h3>

                <ul className="mb-7 mt-5 space-y-3 text-[14px] leading-relaxed text-zinc-800 sm:mb-8">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>2 Bedrooms, Hall, Kitchen & 2 Washrooms</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Machine Floor Scrubbing & Mirror Buffing</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Dry Vacuuming of Sofa, Curtains & Mattress</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Balcony Pressure Wash & Railing Polish</span>
                  </li>
                </ul>
              </div>

              <CtaButton
                variant="saffron"
                size="md"
                fullWidth
                onClick={() => handlePackageChoose("2 BHK")}
                iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
              >
                Select 2 BHK
              </CtaButton>
            </div>

            {/* =====================================
                TIER 3: 3 BHK / VILLA LUXURY
            ===================================== */}
            <div
              style={{ fontFamily: "'Mona Sans', sans-serif" }}
              className="flex h-full flex-col justify-between rounded-2xl border border-stone-900/10 bg-white p-6 shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-900/15 hover:shadow-[0_20px_48px_-16px_rgba(24,24,27,0.11)] sm:rounded-3xl sm:p-7 lg:rounded-[2rem] lg:p-8"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-600 sm:text-sm">
                    Grand Residence
                  </span>

                  <span className="rounded-full bg-[#FAF7F2] border border-stone-900/10 px-3 py-1 text-xs font-medium text-zinc-800">
                    4–5 Experts • 6–7 Hrs
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-2xl">
                  3 BHK / Villa Luxury
                </h3>

                <ul className="mb-7 mt-5 space-y-3 text-[14px] leading-relaxed text-zinc-700 sm:mb-8">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>3+ Bedrooms, Dining, Kitchen & 3 Washrooms</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Wardrobe Exterior & Loft Deep Dusting</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Hospital-Grade Steam Disinfection Included</span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>Dedicated On-Site Quality Supervisor</span>
                  </li>
                </ul>
              </div>

              <CtaButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => handlePackageChoose("3 BHK")}
                iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
              >
                Select 3 BHK / Villa
              </CtaButton>
            </div>
          </div>

          {/* ================= CUSTOM INQUIRY BANNER ================= */}
          <div className="mt-7 flex flex-col items-center justify-between gap-5 rounded-2xl border border-stone-900/10 bg-white p-6 text-center shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] sm:mt-8 sm:rounded-3xl sm:p-7 md:mt-10 md:p-8 lg:flex-row lg:text-left">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C] sm:text-xs">
                Single Room, Sofa Spa, or Commercial Office?
              </div>

              <div className="mt-1.5 text-base font-bold leading-snug tracking-[-0.01em] text-zinc-900 sm:text-lg md:text-xl">
                Book individual Kitchen, Washroom, or Sofa Shampooing
              </div>
            </div>

            <div className="w-full shrink-0 sm:w-auto">
              <CtaButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => openWhatsAppMessage()}
                iconRight={<ArrowRight className="h-4 w-4 shrink-0" />}
              >
                Custom Enquiry on WhatsApp
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
