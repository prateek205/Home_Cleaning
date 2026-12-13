import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, Images, Menu, X } from "lucide-react";
import CtaButton from "../Utils/CTAButtons";

const Navbar = ({
  activePage = "home",
  onChangePage = () => {},
  customLogoUrl = "/homeCleaningImages/logo.jpeg",
  onLogoUpload = () => {},
  onOpenPhotoModal = () => {},
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState(activePage);
  const fileInputRef = useRef(null);

  // Sync with parent if activePage changes externally
  useEffect(() => {
    setSelectedPage(activePage);
  }, [activePage]);

  // Lock background scroll & close on Escape key when mobile dropdown is open
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const navPages = [
    { id: "home", label: "Home" },
    { id: "studio", label: "Transformations" },
    { id: "services", label: "Services" },
    { id: "packages", label: "Packages" },
    { id: "reviews", label: "Testimonials" },
  ];

  // ===============================
  // Logo Upload
  // ===============================
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onLogoUpload(file);
    }
    e.target.value = "";
  };

  // ===============================
  // Smooth Section Navigation
  // ===============================
  const handlePageSelect = (pageId) => {
    setSelectedPage(pageId);
    onChangePage(pageId);
    setMobileOpen(false);

    const sectionIds = {
      home: "home",
      studio: "studio",
      services: "services",
      packages: "packages",
      reviews: "reviews",
      quote: "quote-studio",
      enquiry: "enquiry",
    };

    const targetId = sectionIds[pageId] || pageId;
    const section = document.getElementById(targetId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const logoSrc = customLogoUrl || "/homeCleaningImages/logo.jpeg";

  return (
    <>
      {/* CLEAN DIM OVERLAY (No heavy blur) */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-stone-950/35 transition-opacity duration-300 ease-out lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <header
        className="sticky top-0 left-0 z-50 w-full"
        style={{ fontFamily: "'Mona Sans', sans-serif" }}
      >
        <nav
          style={{
            fontFamily: "'Mona Sans', sans-serif",
            background: mobileOpen ? "#FAF7F2" : "rgba(250, 247, 242, 0.85)",
            backdropFilter: "saturate(180%) blur(16px)",
            WebkitBackdropFilter: "saturate(180%) blur(16px)",
            boxShadow: "0 8px 32px -12px rgba(24, 24, 27, 0.08)",
          }}
          className="relative w-full border-b border-stone-900/10 px-4 py-3 transition-colors duration-300 sm:px-8 lg:px-14"
        >
          {/* FIXED TOP BAR ROW */}
          <div className="grid w-full grid-cols-2 items-center gap-4 lg:grid-cols-3">
            {/* LEFT: LOGO */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => handlePageSelect("home")}
                onDoubleClick={() => fileInputRef.current?.click()}
                title="Click for Home • Double-click to upload custom logo"
                className="group relative flex-shrink-0 cursor-pointer rounded-full focus:outline-none"
              >
                <img
                  src={logoSrc}
                  alt="Shree Swami Samarth Home Cleaning"
                  className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-amber-500 transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* CENTER: DESKTOP NAVIGATION */}
            <div className="hidden items-center justify-center gap-7 whitespace-nowrap text-[14px] lg:flex">
              {navPages.map((page) => {
                const isActive = selectedPage === page.id;

                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handlePageSelect(page.id)}
                    aria-current={isActive ? "page" : undefined}
                    style={{ fontFamily: "'Mona Sans', sans-serif" }}
                    className="group relative flex cursor-pointer flex-col items-center justify-center pt-1.5 pb-0.5 text-[14px] focus:outline-none"
                  >
                    <span
                      className={`transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-zinc-950"
                          : "font-medium text-zinc-600 group-hover:text-zinc-950"
                      }`}
                    >
                      {page.label}
                    </span>

                    {/* Apple-style Micro Indicator Dot */}
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-1.5 w-1.5 rounded-full bg-[#EA580C] transition-all duration-300 ease-out ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-50 opacity-0 group-hover:scale-90 group-hover:opacity-45"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT: COMMON CTA BUTTON + MOBILE MENU */}
            <div className="flex items-center justify-end gap-2.5 sm:gap-3">
              {/* Desktop Book Now */}
              <div className="hidden lg:block">
                <CtaButton
                  variant="saffron"
                  size="md"
                  onClick={() => handlePageSelect("enquiry")}
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Book Now
                </CtaButton>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-900/12 bg-white text-zinc-900 transition-all duration-200 hover:bg-[#F5EFE6] active:scale-[0.94] lg:hidden"
              >
                <Menu
                  className={`h-5 w-5 transition-all duration-300 ${
                    mobileOpen
                      ? "rotate-90 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                />
                <X
                  className={`absolute h-5 w-5 transition-all duration-300 ${
                    mobileOpen
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-0 opacity-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* ==========================================================
              CLEAN SOLID DROPDOWN OVERLAY (No heavy blur, no layout shift)
          ========================================================== */}
          <div
            className={`absolute left-0 right-0 top-full z-50 border-b border-stone-900/10 bg-[#FAF7F2] px-4 shadow-[0_24px_48px_-12px_rgba(24,24,27,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 lg:hidden ${
              mobileOpen
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-3 opacity-0"
            }`}
          >
            <div className="pt-4 pb-5">
              {/* Navigation Links */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {navPages.map((page) => {
                  const isActive = selectedPage === page.id;

                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => handlePageSelect(page.id)}
                      aria-current={isActive ? "page" : undefined}
                      style={{ fontFamily: "'Mona Sans', sans-serif" }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-[14px] transition-all duration-200 active:scale-[0.99] ${
                        isActive
                          ? "border border-[#EA580C]/20 bg-orange-500/12 font-semibold text-zinc-950"
                          : "border border-stone-900/8 bg-white font-medium text-zinc-700 hover:bg-[#F3EDE2] hover:text-zinc-950"
                      }`}
                    >
                      <span>{page.label}</span>

                      {/* Mobile Active Dot */}
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full bg-[#EA580C] transition-all duration-300 ${
                          isActive
                            ? "scale-100 opacity-100"
                            : "scale-0 opacity-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Mobile Common CTA Buttons */}
              <div className="mt-3.5 flex w-full flex-col gap-2.5">
                <CtaButton
                  variant="saffron"
                  size="md"
                  fullWidth
                  onClick={() => handlePageSelect("enquiry")}
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Book Now
                </CtaButton>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
