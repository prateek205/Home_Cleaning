import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, Images, Menu } from "lucide-react";
import CtaButton from "../Utils/CTAButtons";

const Navbar = ({
  activePage = "home",
  onChangePage = () => {},
  customLogoUrl = "/homeCleaningImages/logo.jpeg",
  onLogoUpload = () => {},
  onOpenPhotoModal = () => {},
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);

  // Locally manage active link
  const [selectedPage, setSelectedPage] = useState(activePage);

  const [pillRect, setPillRect] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navTrackRef = useRef(null);
  const linkRefs = useRef({});
  const fileInputRef = useRef(null);

  // Sync with parent if activePage changes externally
  useEffect(() => {
    setSelectedPage(activePage);
  }, [activePage]);

  const navPages = [
    { id: "home", label: "Home" },
    { id: "studio", label: "Transformations" },
    { id: "services", label: "Services" },
    { id: "packages", label: "Packages" },
    { id: "reviews", label: "Testimonials" },
  ];

  // ===============================
  // Navigation Hover Animation
  // ===============================

  const handleLinkHover = (id) => {
    setHoveredNav(id);

    const el = linkRefs.current[id];
    const track = navTrackRef.current;

    if (el && track) {
      const elBox = el.getBoundingClientRect();
      const trackBox = track.getBoundingClientRect();

      setPillRect({
        left: elBox.left - trackBox.left,
        width: elBox.width,
        opacity: 1,
      });
    }
  };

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
    // Immediately update active link
    setSelectedPage(pageId);

    // Update parent component
    onChangePage(pageId);

    setMobileOpen(false);
    setHoveredNav(null);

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
    <header
      className="sticky top-0 left-0 w-full z-50"
      style={{ fontFamily: "'Mona Sans', sans-serif" }}
    >
      <nav
        style={{
          fontFamily: "'Mona Sans', sans-serif",
          background: "rgba(250, 247, 242, 0.72)",
          backdropFilter: "saturate(190%) blur(22px)",
          WebkitBackdropFilter: "saturate(190%) blur(22px)",
          boxShadow: "0 8px 32px -12px rgba(24, 24, 27, 0.08)",
        }}
        className="w-full border-b border-stone-900/10 px-4 sm:px-8 lg:px-14 py-3"
      >
        <div className="w-full grid grid-cols-2 lg:grid-cols-3 items-center gap-4">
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
                className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-500 shadow-md transition-transform duration-300 group-hover:scale-105"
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

          <div
            ref={navTrackRef}
            onMouseLeave={() => {
              setHoveredNav(null);

              setPillRect((prev) => ({
                ...prev,
                opacity: 0,
              }));
            }}
            className="hidden lg:flex relative items-center justify-center gap-1 text-xs sm:text-[13px] font-semibold text-zinc-700 whitespace-nowrap"
          >
            {/* Hover Pill */}

            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${pillRect.left}px)`,
                width: `${pillRect.width}px`,
                opacity: pillRect.opacity,
                transition:
                  "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), width 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease",
              }}
              className="pointer-events-none absolute left-0 top-0 bottom-0 rounded-full bg-stone-900/[0.06]"
            />

            {navPages.map((page) => {
              const isActive = selectedPage === page.id;

              return (
                <button
                  key={page.id}
                  type="button"
                  ref={(el) => {
                    linkRefs.current[page.id] = el;
                  }}
                  onMouseEnter={() => handleLinkHover(page.id)}
                  onClick={() => handlePageSelect(page.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "bg-transparent text-zinc-700 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </div>

          {/* RIGHT: BOOK NOW + MOBILE MENU */}

          <div className="flex items-center justify-end gap-2.5 sm:gap-3">
            {/* Desktop Book Now */}

            <div className="hidden lg:block">
              <CtaButton
                variant="dark"
                size="sm"
                onClick={() => handlePageSelect("enquiry")}
                iconRight={<ArrowRight className="cta-arrow w-3.5 h-3.5" />}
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
              className="lg:hidden w-10 h-10 rounded-full bg-[#F3EDE2] hover:bg-stone-900/10 text-zinc-900 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MOBILE / TABLET NAVIGATION */}

        {mobileOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-stone-900/10 pb-3">
            {/* Navigation Links */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {navPages.map((page) => {
                const isActive = selectedPage === page.id;

                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handlePageSelect(page.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-semibold text-left cursor-pointer transition-all duration-300 ${
                      isActive
                        ? "bg-zinc-900 text-white shadow-sm"
                        : "bg-white/70 text-zinc-900 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    {page.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile Book Now Button */}

            <div className="mt-3 w-full">
              <CtaButton
                variant="dark"
                size="md"
                fullWidth
                onClick={() => handlePageSelect("enquiry")}
                iconRight={<ArrowRight className="cta-arrow w-4 h-4" />}
              >
                Book Now
              </CtaButton>
            </div>

            {/* Mobile Load Photos */}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPhotoModal();
              }}
              className="mt-3 w-full px-4 py-3 rounded-xl bg-orange-50 border border-orange-700/20 text-sm font-semibold text-orange-800 text-left flex items-center gap-2 cursor-pointer transition-colors hover:bg-orange-100"
            >
              <Images className="w-4 h-4 flex-shrink-0" />
              <span>Load Your Real Photos &amp; Logo</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
