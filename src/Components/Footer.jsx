import React from "react";
import { Phone, MapPin, Mail, Clock, Building2 } from "lucide-react";
import { openWhatsAppMessage } from "../Utils/CTAButtons";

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
      <footer className="w-full overflow-hidden border-t border-stone-900/10 bg-[#FAF7F2] font-mona text-stone-600 [&_*]:font-mona">
        {/* ==========================================
            MAIN 4-COLUMN FOOTER
        ========================================== */}

        <div className="grid w-full grid-cols-1 gap-10 px-4 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-12 lg:px-14">
          {/* COLUMN 1: BRAND IDENTITY */}

          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src={logoSrc}
                alt="Shree Swami Samarth Home Cleaning Logo"
                className="h-14 w-14 flex-shrink-0 rounded-full object-cover shadow-sm ring-2 ring-amber-500"
              />

              <div>
                <div className="text-xs font-bold text-orange-700">
                  ॥ श्री स्वामी समर्थ ॥
                </div>

                <div className="text-base font-bold leading-tight text-zinc-900">
                  Shree Swami Samarth
                </div>

                <div className="text-xs font-semibold text-stone-600">
                  Home Cleaning Services
                </div>
              </div>
            </div>

            <div className="text-sm font-semibold italic text-zinc-900">
              “Clean Home... Happy Home...”
            </div>

            <p className="text-sm font-bold leading-relaxed tracking-normal text-stone-600">
              Residential and commercial deep-cleaning specialists using
              eco-safe, child-friendly solutions and industrial scrubbing &amp;
              steam machines across Maharashtra.
            </p>
          </div>

          {/* COLUMN 2: QUICK NAVIGATION LINKS */}

          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Pages
            </h4>

            <ul className="space-y-2.5 text-sm font-bold text-stone-600">
              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("home")}
                  className="cursor-pointer transition-colors hover:text-orange-700"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("studio", "studio")}
                  className="cursor-pointer transition-colors hover:text-orange-700"
                >
                  Transformation
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("services", "services")}
                  className="cursor-pointer transition-colors hover:text-orange-700"
                >
                  Services
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("packages", "packages")}
                  className="cursor-pointer transition-colors hover:text-orange-700"
                >
                  Packages
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("enquiry", "enquiry")}
                  className="cursor-pointer transition-colors hover:text-orange-700"
                >
                  Instant Enquiry
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => handlePageNav("reviews", "reviews")}
                  className="cursor-pointer transition-colors hover:text-orange-700"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: SERVICE AREAS */}

          <div className="space-y-3 lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Service Areas
            </h4>

            <ul className="space-y-2 text-sm font-bold text-stone-600">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-orange-700" />
                <span>Chhatrapati Sambhajinagar</span>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-orange-700" />
                <span>Pune &amp; Pimpri-Chinchwad</span>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-orange-700" />
                <span>Mumbai &amp; Navi Mumbai</span>
              </li>

              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-orange-700" />
                <span>Nagpur, Nashik &amp; Amravati</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: CONTACT & HOURS */}

          <div className="space-y-3 lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Contact &amp; Hours
            </h4>

            <ul className="space-y-2.5 text-sm text-stone-600">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-700" />

                <div>
                  <div className="font-bold text-zinc-900">+91 98765 43210</div>

                  <div className="text-[12px] font-bold">
                    Booking &amp; Support Desk
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-700" />

                <span className="break-all font-bold">
                  care@swamisamarthcleaning.in
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-700" />

                <div>
                  <div className="font-bold text-zinc-900">
                    Mon – Sun: 7:00 AM – 9:00 PM
                  </div>

                  <div className="text-[12px] font-bold">Open All 7 Days</div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-700" />

                <span className="font-bold">Maharashtra Service Network</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ==========================================
            BOTTOM COPYRIGHT BAR
        ========================================== */}

        <div className="w-full border-t border-stone-900/10 bg-[#F3EDE2]">
          <div className="mx-auto flex w-full flex-col items-center justify-center gap-3 px-4 py-5 text-center text-[11px] text-stone-600 sm:flex-row sm:justify-between sm:gap-4 sm:px-8 sm:text-left lg:px-14">
            <div className="text-center text-sm font-bold">
              &copy; {new Date().getFullYear()} Shree Swami Samarth Home
              Cleaning. All Rights Reserved.
            </div>

            <div className="inline-flex cursor-pointer items-center justify-center gap-1.5 text-sm font-semibold text-zinc-900 transition-colors">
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
    </>
  );
};

export default Footer;
