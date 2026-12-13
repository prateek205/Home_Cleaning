import React from "react";
import {
  Phone,
  ChevronRight,
  MapPin,
  Mail,
  Clock,
  Building2,
  ArrowUp,
} from "lucide-react";
import CTAButtons, { openWhatsAppMessage } from "../Utils/CTAButtons";

const BRAND_PHONE = "+919876543210";

const Footer = ({
  logoSrc = "/homeCleaningImages/logo.jpeg",
  onNavigate = () => {},
}) => {
  const handlePageNav = (pageId, sectionId) => {
    const targetEl = sectionId ? document.getElementById(sectionId) : null;

    if (targetEl) {
      const navbarHeight = 100;

      const targetPosition =
        targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });
    } else {
      onNavigate(pageId || "enquiry");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <footer className="w-full bg-[#FAF7F2] border-t border-stone-900/10 text-stone-600 overflow-hidden font-mona [&_*]:font-mona">
        {/* Top Conversion CTA Banner */}
        <div className="w-full border-b border-stone-900/10 bg-[#F3EDE2]">
          <div className="w-full px-4 sm:px-8 lg:px-14 py-12 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <span className="inline-block text-xs font-bold text-orange-700 mb-1">
                ॥ श्री स्वामी समर्थ ॥ • Same-Day &amp; Weekend Slots Available
              </span>

              <h3 className="font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-zinc-900">
                Ready for a spotless home today?
              </h3>

              <p className="text-sm text-stone-600 mt-1">
                Get an instant itemized estimate in seconds or call our booking
                desk directly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <CTAButtons
                variant="outline"
                size="md"
                href={`tel:${BRAND_PHONE}`}
                iconLeft={<Phone className="w-4 h-4 text-orange-700" />}
                className="w-full sm:w-auto"
              >
                Call +91 98765 43210
              </CTAButtons>

              <CTAButtons
                variant="saffron"
                size="md"
                onClick={() => handlePageNav("enquiry", "enquiry")}
                iconRight={<ChevronRight className="cta-arrow w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Get Instant Enquiry
              </CTAButtons>
            </div>
          </div>
        </div>

        {/* Main 4-Column Commercial Footer */}
        <div className="w-full px-4 sm:px-8 lg:px-14 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={logoSrc}
                alt="Shree Swami Samarth Home Cleaning Logo"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-500 shadow-md flex-shrink-0"
              />

              <div>
                <div className="font-bold text-orange-700 text-xs">
                  ॥ श्री स्वामी समर्थ ॥
                </div>

                <div className="font-bold text-zinc-900 text-base leading-tight">
                  Shree Swami Samarth
                </div>

                <div className="font-semibold text-stone-600 text-xs">
                  Home Cleaning Services
                </div>
              </div>
            </div>

            <div className="text-zinc-900 font-semibold italic text-sm">
              “Clean Home... Happy Home...”
            </div>

            <p className="text-sm font-bold leading-medium tracking-normal text-stone-600">
              Residential and commercial deep-cleaning specialists using
              eco-safe, child-friendly solutions and industrial scrubbing &amp;
              steam machines across Maharashtra.
            </p>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-900">
              Pages
            </h4>

            <ul className="space-y-2.5 text-sm font-bold text-stone-600">
              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("home")}
                  className="hover:text-orange-700 transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("studio", "studio")}
                  className="hover:text-orange-700 transition-colors cursor-pointer"
                >
                  Transformation
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("services", "services")}
                  className="hover:text-orange-700 transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("packages", "packages")}
                  className="hover:text-orange-700 transition-colors cursor-pointer"
                >
                  Packages
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("enquiry", "enquiry")}
                  className="hover:text-orange-700 transition-colors cursor-pointer"
                >
                  Instant Enquiry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("reviews", "reviews")}
                  className="hover:text-orange-700 transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-900">
              Service Areas
            </h4>

            <ul className="space-y-2 text-sm font-bold text-stone-600">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-700 flex-shrink-0" />
                <span>Chhatrapati Sambhajinagar</span>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-700 flex-shrink-0" />
                <span>Pune &amp; Pimpri-Chinchwad</span>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-700 flex-shrink-0" />
                <span>Mumbai &amp; Navi Mumbai</span>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-700 flex-shrink-0" />
                <span>Nagpur, Nashik &amp; Amravati</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-900">
              Contact &amp; Hours
            </h4>

            <ul className="space-y-2.5 text-sm text-stone-600">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-orange-700 mt-0.5 flex-shrink-0" />

                <div>
                  <div className="font-bold text-zinc-900">+91 98765 43210</div>
                  <div className="text-[12px] font-bold">
                    Booking &amp; Support Desk
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-orange-700 mt-0.5 flex-shrink-0" />
                <span className="break-all font-bold">
                  care@swamisamarthcleaning.in
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />

                <div>
                  <div className="font-bold text-zinc-900">
                    Mon – Sun: 7:00 AM – 9:00 PM
                  </div>
                  <div className="text-[12px] font-bold">Open All 7 Days</div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-orange-700 mt-0.5 flex-shrink-0" />
                <span className="font-bold">Maharashtra Service Network</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="w-full border-t border-stone-900/10 bg-[#F3EDE2]">
          <div className="mx-auto w-full px-4 sm:px-8 lg:px-14 py-5 flex flex-col items-center justify-center sm:flex-row sm:justify-between gap-3 sm:gap-4 text-center sm:text-left text-[11px] text-stone-600">
            <div className="font-bold text-sm text-center">
              &copy; {new Date().getFullYear()} Shree Swami Samarth Home
              Cleaning. All Rights Reserved.
            </div>

            <div className="inline-flex items-center justify-center gap-1.5 text-zinc-900 font-semibold text-sm transition-colors cursor-pointer">
              <span>Developed by</span>
              <a
                href="https://www.techsuryaitsolution.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Tech Surya IT Solution website"
                className="inline-flex items-center"
              >
                <img
                  src="/techSuryaLogo-bg.png"
                  alt="Tech Surya IT Solution"
                  loading="lazy"
                  className="h-auto w-[75px] object-contain transition-transform duration-300 hover:scale-105 sm:w-[90px] md:w-[100px]"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Pill */}
      <button
        type="button"
        onClick={() => openWhatsAppMessage()}
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-20 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-600 to-green-700 text-white flex items-center justify-center shadow-[0_12px_28px_rgba(21,128,61,0.38)] hover:scale-105 transition-transform duration-300 cursor-pointer font-mona [&_*]:font-mona"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.564-1.722a12.74 12.74 0 0 0 6.34 1.686h.006c7.058 0 12.794-5.74 12.794-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.404h-.004a10.58 10.58 0 0 1-5.396-1.478l-.388-.23-3.896 1.022 1.04-3.798-.252-.402a10.562 10.562 0 0 1-1.622-5.638c0-5.854 4.764-10.618 10.622-10.618 2.836 0 5.502 1.106 7.506 3.112a10.55 10.55 0 0 1 3.108 7.51c0 5.856-4.764 10.62-10.622 10.62zm5.826-7.954c-.32-.16-1.89-.932-2.182-1.038-.294-.106-.506-.16-.72.16-.212.32-.824 1.038-1.01 1.252-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.212 2.256 3.444 5.464 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.518-.08-.134-.292-.214-.612-.374z" />
        </svg>

        <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-16 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-stone-900/10 text-zinc-900 text-xs font-semibold shadow-lg">
          Chat on WhatsApp
        </span>
      </button>
    </>
  );
};

export default Footer;
