import React from "react";
import { Leaf, Cog, ShieldCheck, Zap, ArrowRight } from "lucide-react";

const Services = ({ onNavigate = () => {} }) => {
  const scrollToSection = (sectionId) => {
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      onNavigate(sectionId);
    }
  };

  const standards = [
    {
      id: "eco-safe",
      colSpan: "md:col-span-7",
      icon: Leaf,
      iconBg: "bg-emerald-500/10 text-emerald-700 border-emerald-500/15",
      badge: "100% Child & Pet Safe",
      badgeColor: "text-emerald-700",
      title: "Eco-Safe Hospital-Grade Solutions",
      titleSize: "text-xl sm:text-2xl lg:text-[1.65rem]",
      desc: "Zero harsh hydrochloric acid fumes. Our pH-balanced, biodegradable solutions eliminate 99.9% germs while protecting Italian marble, granite, and chrome finishes.",
      actionText: "View Safe Cleaning Process",
      targetId: "studio",
    },
    {
      id: "rotary-steam",
      colSpan: "md:col-span-5",
      icon: Cog,
      iconBg: "bg-orange-500/10 text-[#EA580C] border-orange-500/15",
      badge: "Industrial Precision",
      badgeColor: "text-[#EA580C]",
      title: "Rotary & Steam Systems",
      titleSize: "text-xl sm:text-2xl",
      desc: "Single-disc floor scrubbers, high-pressure jets, and dry steam sanitizers restore mirror-like clarity to tiles and upholstery.",
      actionText: "See Before & After",
      targetId: "studio",
    },
    {
      id: "verified-team",
      colSpan: "md:col-span-5",
      icon: ShieldCheck,
      iconBg: "bg-stone-900/5 text-zinc-900 border-stone-900/10",
      badge: "Verified Specialists",
      badgeColor: "text-stone-600",
      title: "Uniformed & Background-Checked",
      titleSize: "text-xl sm:text-2xl",
      desc: "Punctual, verified professionals guided by a dedicated on-site supervisor with a complete room-by-room quality checklist.",
      actionText: "Explore Home Packages",
      targetId: "packages",
    },
    {
      id: "express-slots",
      colSpan: "md:col-span-7",
      icon: Zap,
      iconBg: "bg-orange-500/10 text-[#EA580C] border-orange-500/15",
      badge: "Festive & Griha Pravesh Ready",
      badgeColor: "text-[#EA580C]",
      title: "Same-Day Express Slots & Clear Pricing",
      titleSize: "text-xl sm:text-2xl lg:text-[1.65rem]",
      desc: "Preparing for guests, festivals, or a new home move-in? Reserve morning or afternoon slots with upfront, zero-surprise pricing.",
      actionText: "Check Instant Quote",
      targetId: "enquiry",
    },
  ];

  return (
    <div
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
      className="w-full overflow-hidden bg-[#FAF7F2] font-mona text-zinc-900 [&_*]:font-mona"
    >
      {/* =========================================================
          SECTION: CRAFTED STANDARDS
      ========================================================= */}
      <section
        id="services"
        className="w-full border-t border-stone-900/10 py-10 sm:py-14 lg:py-20 xl:py-24"
      >
        {/* Main Container */}
        <div className="mx-auto w-full max-w-[1656px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          {/* HEADER */}
          <div className="mx-auto mb-9 w-full max-w-3xl text-center sm:mb-11 lg:mb-14">
            <span className="mb-3 inline-block rounded-full bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
              Crafted Standards
            </span>

            <h2 className="text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
              Why families trust{" "}
              <span className="text-[#EA580C]">
                Shri Swami Samarth Services
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Hospital-grade hygiene combined with gentle, surface-safe
              machinery for every room in your home.
            </p>
          </div>

          {/* 12 COLUMN ASYMMETRIC BENTO GRID */}
          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-12 lg:gap-6">
            {standards.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  style={{ fontFamily: "'Mona Sans', sans-serif" }}
                  className={`${item.colSpan} group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-stone-900/10 bg-white p-6 shadow-[0_12px_36px_-16px_rgba(24,24,27,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-900/15 hover:shadow-[0_20px_48px_-16px_rgba(24,24,27,0.11)] sm:rounded-[2rem] sm:p-8 lg:p-9`}
                >
                  {/* Top Icon */}
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:mb-8 ${item.iconBg}`}
                  >
                    <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  {/* Text Content */}
                  <div>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider sm:text-xs ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>

                    <h3
                      className={`mb-2.5 mt-1.5 font-bold tracking-[-0.02em] text-zinc-900 ${item.titleSize}`}
                    >
                      {item.title}
                    </h3>

                    <p className="text-[14px] leading-relaxed text-stone-600 sm:text-[15px]">
                      {item.desc}
                    </p>

                    {/* Common 14px Apple-style Micro Action */}
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.targetId)}
                      style={{ fontFamily: "'Mona Sans', sans-serif" }}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#EA580C] transition-colors hover:text-[#D94E07]"
                    >
                      <span>{item.actionText}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
